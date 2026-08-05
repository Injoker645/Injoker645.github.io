# Injoker645.github.io

Personal portfolio for **Moaaz Tameer** — static HTML / CSS / JS + `data/site.json`.

Live target: **https://injoker645.github.io/** (rename this repo from `academic-cv` and enable GitHub Pages).

## Preview locally

```bash
python -m http.server 8080
```

## Edit content

| File | Purpose |
|------|---------|
| [`data/site.json`](data/site.json) | Almost all page copy |
| [`files/Moaaz-Tameer-CV.pdf`](files/Moaaz-Tameer-CV.pdf) | CV download |
| [`images/profile.png`](images/profile.png) | Portrait |
| [`_ops/`](_ops/) | README patches + apply script for other GitHub repos (not deployed to Pages) |

## Deploy

Settings → Pages → Source: **GitHub Actions** (workflow: `.github/workflows/pages.yml`).

Suggested GitHub description: `Personal site for Moaaz Tameer — research, writing, and selected projects.`

## Agent notes

See [`.agentcontext`](.agentcontext) and [`_ops/AGENT_HUB.md`](_ops/AGENT_HUB.md).
