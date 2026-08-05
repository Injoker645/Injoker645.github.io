# NLP

Natural language processing experiments, centred on **PubMed paper tag prediction**.

The main work lives in [`PubMed_Tagger/`](PubMed_Tagger/). Older classifier notebooks were moved out of the legacy [`Classifiers`](https://github.com/Injoker645/Classifiers) repo into this layout.

---

## Status (2026-08-05)

**Active — research notebooks, not a production pipeline.**

`PubMed_Tagger/` holds the scraper, sample COVID-domain dataset, BERT and sequential models, and the project proposal. Notebooks are the source of truth; there is no packaged library or CI here yet.

---

## PubMed_Tagger

Medical papers on [PubMed](https://pubmed.ncbi.nlm.nih.gov/) often ship without MeSH-style tags, which hurts search and downstream indexing. This project predicts missing tags from title and abstract text.

**Approach**

- Scrape and preprocess PubMed records (`Data Importing.ipynb`)
- Train a BERT-based tag predictor (`BERT Model.ipynb`)
- Compare against a simpler sequential model (`PubMed Paper Tagger Sequential .ipynb`)
- Evaluate with precision, recall, and F1 on multi-label tags

**Files**

| File | Role |
|------|------|
| `Data Importing.ipynb` | Web scraper and data preprocessor |
| `BERT Model.ipynb` | BERT-based multi-label tag predictor |
| `PubMed Paper Tagger Sequential .ipynb` | Baseline sequential NLP model |
| `Covid_Papers.csv` | Sample COVID-domain dataset |
| `PubMed_Tagger_Proposal.pdf` | Full project proposal |

**View notebooks on nbviewer** (GitHub does not render `.ipynb` inline):

- [BERT Model.ipynb](https://nbviewer.org/github/Injoker645/NLP/blob/main/PubMed_Tagger/BERT%20Model.ipynb)
- [PubMed Paper Tagger Sequential .ipynb](https://nbviewer.org/github/Injoker645/NLP/blob/main/PubMed_Tagger/PubMed%20Paper%20Tagger%20Sequential%20.ipynb)
- [Data Importing.ipynb](https://nbviewer.org/github/Injoker645/NLP/blob/main/PubMed_Tagger/Data%20Importing.ipynb)
- [PubMed_Tagger_Proposal.pdf](https://nbviewer.org/github/Injoker645/NLP/blob/main/PubMed_Tagger/PubMed_Tagger_Proposal.pdf)

---

## Repository layout

```
NLP/
└── PubMed_Tagger/
    ├── *.ipynb
    ├── Covid_Papers.csv
    └── PubMed_Tagger_Proposal.pdf
```

---

## Related repos

- [`Classifiers`](https://github.com/Injoker645/Classifiers) — archived predecessor with overlapping PubMed keyword notebooks; use this repo instead.

---

## Author

Moaaz Tameer Islam ([@Injoker645](https://github.com/Injoker645))
