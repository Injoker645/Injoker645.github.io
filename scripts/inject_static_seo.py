#!/usr/bin/env python3
"""Inject JSON-LD and noscript snapshots from data/site.json into index.html.

Keeps data/site.json as the source of truth while improving crawler/no-JS access.
"""

from __future__ import annotations

import html
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SITE_JSON = ROOT / "data" / "site.json"
INDEX = ROOT / "index.html"


def esc(text: str) -> str:
    return html.escape(text or "", quote=True)


def link_list(links: list[dict]) -> str:
    if not links:
        return ""
    parts = []
    for link in links:
        parts.append(
            f'<a href="{esc(link.get("url", ""))}">{esc(link.get("label", "Link"))}</a>'
        )
    return "<p>" + " · ".join(parts) + "</p>"


def render_entries(items: list[dict]) -> str:
    blocks = []
    for item in items:
        blocks.append(
            "<article>"
            f"<h3>{esc(item.get('title', ''))}</h3>"
            f"<p><strong>{esc(item.get('subtitle', ''))}</strong>"
            + (f" · {esc(item['meta'])}" if item.get("meta") else "")
            + "</p>"
            f"<p>{esc(item.get('summary', ''))}</p>"
            + link_list(item.get("links") or [])
            + "</article>"
        )
    return "\n".join(blocks)


def build_jsonld(data: dict) -> str:
    same_as = [item["url"] for item in data.get("social", []) if item.get("url")]
    pubs = []
    for item in data.get("publications", []):
        links = item.get("links") or []
        url = links[0]["url"] if links else "https://injoker645.github.io/"
        pubs.append(
            {
                "@type": "ScholarlyArticle",
                "name": item.get("title"),
                "url": url,
                "author": {
                    "@type": "Person",
                    "name": data.get("name"),
                },
            }
        )

    payload = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": data.get("name"),
        "url": "https://injoker645.github.io/",
        "email": data.get("email"),
        "jobTitle": data.get("headline"),
        "description": data.get("tagline") or (data.get("bio") or [""])[0],
        "image": "https://injoker645.github.io/images/profile.png",
        "sameAs": same_as,
        "alumniOf": [
            {
                "@type": "CollegeOrUniversity",
                "name": "Uppsala University",
            },
            {
                "@type": "CollegeOrUniversity",
                "name": "National University of Sciences and Technology",
            },
        ],
        "worksFor": {
            "@type": "Organization",
            "name": "KTH Royal Institute of Technology",
        },
        "knowsAbout": data.get("interests") or [],
        "hasCredential": pubs,
    }
    dumped = json.dumps(payload, ensure_ascii=False, indent=2)
    return f'<script type="application/ld+json">\n{dumped}\n</script>'


def replace_block(source: str, start: str, end: str, inner: str) -> str:
    marker_start = f"<!-- {start} -->"
    marker_end = f"<!-- {end} -->"
    if marker_start not in source or marker_end not in source:
        raise SystemExit(f"Missing markers {start}/{end} in index.html")
    before, rest = source.split(marker_start, 1)
    _, after = rest.split(marker_end, 1)
    return before + marker_start + "\n" + inner + "\n" + marker_end + after


def main() -> None:
    data = json.loads(SITE_JSON.read_text(encoding="utf-8"))
    html_text = INDEX.read_text(encoding="utf-8")

    hero = (
        "<noscript>\n"
        f"<p>{esc(data.get('name', ''))} · {esc(data.get('headline', ''))}</p>\n"
        f"<p>{esc(data.get('tagline', ''))}</p>\n"
        "<p>"
        f'<a href="{esc(data.get("cvUrl", "files/Moaaz-Tameer-CV.pdf"))}">Download CV</a> · '
        f'<a href="{esc(data.get("preprintUrl", ""))}">Latest preprint</a> · '
        '<a href="https://urn.kb.se/resolve?urn=urn:nbn:se:uu:diva-596257">Master’s thesis</a>'
        "</p>\n"
        "</noscript>"
    )

    research = (
        "<noscript>\n"
        + render_entries(data.get("currentResearch") or [])
        + "\n</noscript>"
    )
    publications = (
        "<noscript>\n"
        + render_entries(data.get("publications") or [])
        + "\n</noscript>"
    )

    html_text = replace_block(html_text, "SITE_JSONLD_START", "SITE_JSONLD_END", build_jsonld(data))
    html_text = replace_block(html_text, "SITE_STATIC_HERO_START", "SITE_STATIC_HERO_END", hero)
    html_text = replace_block(
        html_text, "SITE_STATIC_RESEARCH_START", "SITE_STATIC_RESEARCH_END", research
    )
    html_text = replace_block(
        html_text,
        "SITE_STATIC_PUBLICATIONS_START",
        "SITE_STATIC_PUBLICATIONS_END",
        publications,
    )

    INDEX.write_text(html_text, encoding="utf-8")
    print(f"Injected SEO snapshot into {INDEX}")


if __name__ == "__main__":
    main()
