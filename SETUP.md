# Setup

## Preview

```bash
python3 scripts/inject_static_seo.py
python3 -m http.server 8080
```

Open http://localhost:8080

## Deploy

1. Merge to `main`
2. GitHub Pages should rebuild from Actions or `main` branch root
3. Live URL: https://injoker645.github.io/

## Content edits

Edit `data/site.json`, then re-run `python3 scripts/inject_static_seo.py` before committing if you want the static SEO snapshot refreshed locally. CI also runs the inject step for Actions-based Pages deploys.
