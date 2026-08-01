# Injoker645.github.io

Personal portfolio for **Moaaz Tameer** — a small static site (HTML / CSS / JS + `data/site.json`).

## Local preview

Any static server from the repo root:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Edit content

Almost everything user-facing lives in [`data/site.json`](data/site.json).  
CV PDF: [`files/Moaaz-Tameer-CV.pdf`](files/Moaaz-Tameer-CV.pdf).  
Portrait: [`images/profile.png`](images/profile.png) (replace when you have a preferred photo).

## Deploy

Intended host: GitHub Pages at `https://injoker645.github.io/`.

1. Rename this repository to `Injoker645.github.io` (Settings → General → Repository name), **or** keep the current name and set Pages to deploy from `main` / root.
2. Settings → Pages → Source: GitHub Actions (workflow included) or “Deploy from branch” → `main` / `/ (root)`.

## Agent notes

See [`.agentcontext`](.agentcontext) (short) and the private `kaam-private` hub for full background / TODOs.

## Suggested GitHub metadata

- **Name:** `Injoker645.github.io`
- **Description:** Personal site for Moaaz Tameer — research, writing, and selected projects.
- **Topics:** `portfolio`, `github-pages`, `personal-website`
