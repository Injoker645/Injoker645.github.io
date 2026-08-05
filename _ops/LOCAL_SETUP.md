# Local Windows layout (`C:\Kaam`)

```
C:\Kaam\
  Injoker645.github.io\     # this site (clone of academic-cv until renamed)
  ToSMod\
  epiroc-hackathon\
  NLP\
  Inter-University-Big-Data-Challenge-2022\
  AirBnB\
  EDAs\
  Classifiers\
  GAIA-Hackathon-EmpowerMedica\
  empower-medica\
  kaam-private\             # optional private hub — create when ready
```

## One-time

1. Clone site + other repos under `C:\Kaam`.
2. `bash Injoker645.github.io/_ops/scripts/apply-repo-updates.sh --repos-dir C:\Kaam`
3. On GitHub: rename site repo → `Injoker645.github.io`, enable Pages (Actions).
4. Privatize `assignz`; delete forks; archive archived projects.
5. Optional: `gh repo create Injoker645/kaam-private --private` and copy `_ops/AGENT_HUB.md` + `_ops/LOCAL_SETUP.md` there.
