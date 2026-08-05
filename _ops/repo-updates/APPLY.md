# Apply repo README updates

Patches live in `_ops/repo-updates/<repo>/`. Each folder contains:

- `README.md` — full replacement README
- `github-description.txt` — one-line GitHub repo description
- `github-topics.txt` — comma-separated topics (optional)

Branch name for all repos: **`cursor/readme-final-2026-08-05`**

## Prerequisites

1. **Personal GitHub CLI auth** — `gh auth login` as `@Injoker645` (cloud agent tokens cannot push to these repos).
2. **Local clones** — one directory per repo. Expected layout:

   **Windows (primary):**
   ```
   C:\Kaam\
   ├── ToSMod\
   ├── epiroc-hackathon\
   ├── NLP\
   └── ...
   ```

   **Linux / cloud workspace parent:**
   ```
   /workspace/../
   ├── ToSMod/
   ├── epiroc-hackathon/
   └── ...
   ```

3. **Patch source** — this `_ops/repo-updates/` tree (from `kaam-private` bootstrap or this workspace).

## Quick apply (script)

From the directory that contains both `_ops/` and your repo clones:

```bash
bash _ops/scripts/apply-repo-updates.sh
```

Dry run:

```bash
bash _ops/scripts/apply-repo-updates.sh --dry-run
```

## Manual apply (single repo)

Example for `ToSMod`:

```bash
cd C:\Kaam\ToSMod   # or your clone path

git fetch origin
git checkout main
git pull origin main
git checkout -b cursor/readme-final-2026-08-05

cp /path/to/_ops/repo-updates/ToSMod/README.md ./README.md
git add README.md
git commit -m "docs: refresh README and status (2026-08-05)"

gh repo edit Injoker645/ToSMod \
  --description "$(cat /path/to/_ops/repo-updates/ToSMod/github-description.txt)" \
  --add-topic content-moderation --add-topic nlp   # or use topics file

git push -u origin cursor/readme-final-2026-08-05
gh pr create --title "docs: README refresh 2026-08-05" --body "Status section and metadata update from kaam-private patches."
```

Repeat for each repo in the table below.

## Repo checklist

| Repo | Disposition | Archive on GitHub? |
|------|-------------|-------------------|
| ToSMod | KEEP / feature | No |
| epiroc-hackathon | KEEP / feature | No |
| NLP | KEEP | No |
| empower-medica | KEEP placeholder | No |
| Inter-University-Big-Data-Challenge-2022 | ARCHIVE | Yes — mark archived after merge |
| AirBnB | ARCHIVE | Yes |
| EDAs | ARCHIVE | Yes |
| Classifiers | ARCHIVE | Yes |
| GAIA-Hackathon-EmpowerMedica | ARCHIVE | Yes |

Archive after README PR merges:

```bash
gh repo archive Injoker645/Classifiers --yes
# repeat for other ARCHIVE repos
```

## Other housekeeping (not covered by script)

- [`ASSIGNZ_NOTE.md`](ASSIGNZ_NOTE.md) — privatize `assignz`
- [`FORKS_DELETE.md`](FORKS_DELETE.md) — delete stale forks

## Verification

After each PR merges:

```bash
gh repo view Injoker645/ToSMod --json description,repositoryTopics
```

Confirm README renders on GitHub (images in ToSMod require `docs/images/` paths unchanged).
