# Setup

## Ship checklist

1. Merge this branch to `main` (or pull latest `main`).
2. On GitHub: **Rename** `academic-cv` → `Injoker645.github.io`.
3. Settings → Pages → Source: **GitHub Actions**.
4. On your machine under `C:\Kaam`, run:

```powershell
bash Injoker645.github.io\_ops\scripts\apply-repo-updates.sh --repos-dir C:\Kaam
```

5. Privatize `assignz`; delete forks listed in `_ops/repo-updates/FORKS_DELETE.md`; archive repos marked archived in `_ops/AGENT_HUB.md`.

## Cloud agent limits

This environment can push to the site repo only. It cannot rename the repo, enable Pages via API, create `kaam-private`, or push README PRs to other repositories. Those steps need your GitHub account (UI or local `gh`).
