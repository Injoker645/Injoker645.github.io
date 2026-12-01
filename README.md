# Injoker645.github.io

Personal academic portfolio for **Moaaz Tameer Islam** — static HTML / CSS / JS + `data/site.json`.

Live site: **https://injoker645.github.io/**

## Preview locally

```bash
python3 scripts/inject_static_seo.py   # optional; also runs in Pages CI
python3 -m http.server 8080
```

## Edit content

| File | Purpose |
|------|---------|
| [`data/site.json`](data/site.json) | Almost all page copy |
| [`files/Moaaz-Tameer-CV.pdf`](files/Moaaz-Tameer-CV.pdf) | CV download |
| [`images/profile.png`](images/profile.png) | Portrait |
| [`scripts/inject_static_seo.py`](scripts/inject_static_seo.py) | JSON-LD + noscript snapshot for Pages |
| [`_ops/`](_ops/) | README patches for other repos (not deployed) |

## Deploy

Settings → Pages → Source: **GitHub Actions** (or branch deploy from `main`).  
Workflow: `.github/workflows/pages.yml`.

## Agent notes

See [`.agentcontext`](.agentcontext) and [`_ops/AGENT_HUB.md`](_ops/AGENT_HUB.md).
