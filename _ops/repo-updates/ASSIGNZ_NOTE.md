# Privatize `assignz`

**Repo:** https://github.com/Injoker645/assignz  
**Action:** Make private (or delete if no longer needed).

## Why

`assignz` holds solutions and notebooks for **1MS041 — Scientific Computing with Python and MATLAB** (Uppsala University). Course solution repos should not stay public — they violate academic integrity expectations if discoverable by future students.

## Recommended steps

Run from a machine with personal `gh auth` (not the cloud agent token):

```bash
# Option A — privatize (keeps your copy, hides from search)
gh repo edit Injoker645/assignz --visibility private

# Option B — delete entirely if you no longer need the remote copy
# gh repo delete Injoker645/assignz --yes
```

## After privatizing

1. Remove any public links to `assignz` from portfolio site, CV, or README cross-references.
2. If cloned locally, keep the local copy; no need to purge unless desired.
3. Do **not** re-push course solutions to a new public repo under a different name.

## Cloud agent note

The Cursor cloud agent cannot change visibility on repos outside its allowed push scope. This must be done manually with your GitHub account.
