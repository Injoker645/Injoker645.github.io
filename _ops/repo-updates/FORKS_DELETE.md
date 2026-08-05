# Delete unused fork mirrors

These forks add noise to the public profile and are not maintained. Delete them from GitHub.

## Repos to delete

| Repo | URL | Reason |
|------|-----|--------|
| **CKM-mirror** | https://github.com/Injoker645/CKM-mirror | Stale mirror; no active development |
| **llm-examples** | https://github.com/Injoker645/llm-examples | Fork of examples; not customized or maintained |
| **streamlit-example** | https://github.com/Injoker645/streamlit-example | Fork of Streamlit demo; superseded by project-specific repos |

## Commands

Requires personal `gh auth`:

```bash
gh repo delete Injoker645/CKM-mirror --yes
gh repo delete Injoker645/llm-examples --yes
gh repo delete Injoker645/streamlit-example --yes
```

## Before deleting

- Confirm you have no unpushed commits on these forks that exist nowhere else.
- If any fork was used as a upstream for a local clone, archive the local clone first.

## Cloud agent note

The cloud agent cannot delete GitHub repos. Run the commands above locally.
