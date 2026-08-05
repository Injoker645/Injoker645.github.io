# `_ops` — portfolio ops kit

Public-safe bootstrap for keeping Moaaz’s GitHub surface area consistent with the site.

This lives in the site repo so a cloud agent (or you) can always find the latest README patches and apply script. It is **excluded from GitHub Pages** (see `.github/workflows/pages.yml`).

## Layout

| Path | Purpose |
|------|---------|
| `repo-updates/<repo>/` | Final README + GitHub description/topics |
| `repo-updates/APPLY.md` | Manual apply notes |
| `repo-updates/ASSIGNZ_NOTE.md` | Privatize course repo |
| `repo-updates/FORKS_DELETE.md` | Delete unused forks |
| `scripts/apply-repo-updates.sh` | One-shot apply (needs your `gh` auth) |
| `AGENT_HUB.md` | Condensed agent background |
| `LOCAL_SETUP.md` | `C:\Kaam` layout |

## Apply (your machine)

```powershell
mkdir C:\Kaam
cd C:\Kaam
gh repo clone Injoker645/academic-cv Injoker645.github.io
# clone the other public repos beside it, then:
bash Injoker645.github.io\_ops\scripts\apply-repo-updates.sh --repos-dir C:\Kaam
```

Then rename `academic-cv` → `Injoker645.github.io` on GitHub, enable Pages, privatize/delete/archive per the notes.

## Why this isn’t a private `kaam-private` repo yet

The Cursor cloud token for this environment can only push to the linked site repository. It cannot create private repos or open PRs on ToSMod / friends. Once you create `kaam-private`, copy `AGENT_HUB.md` + `LOCAL_SETUP.md` there as the long-form source of truth and keep `.agentcontext` version headers in sync.
