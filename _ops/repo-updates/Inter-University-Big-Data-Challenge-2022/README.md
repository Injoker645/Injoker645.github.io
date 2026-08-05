# Inter-University Big Data Challenge 2022

**US health insurance customer segmentation with Gaussian Mixture Models.**

Submission for the [Inter-University Big Data Challenge 2022](https://stemfellowship.org/inter-university-big-data-challenge/) (STEM Fellowship). The analysis clusters synthetic US health insurance customers by demographic and cost features to identify distinct risk groups.

---

## Status (archived 2026-08-05)

**Archived — competition submission preserved as-is.**

This repo is a historical snapshot. The notebook filename retains a typo (`Inusrance`); paths in the notebook reference `insurance.csv` correctly.

---

## What is here

| File | Description |
|------|-------------|
| `Inusrance Groups Clusters.ipynb` | Full analysis: one-hot encoding, GMM clustering at several component counts, visualisation |
| `insurance.csv` | Dataset used in the notebook |

**Method:** `sklearn.mixture.GaussianMixture` on encoded features (age, sex, BMI, children, smoker, region, charges). The notebook explores models with 2, 3, 4, and 6 components and compares cluster profiles.

---

## Results and recognition

- **Roche Research Solution Award — 3rd place** (IUBDC 2022)
- **STEM Fellowship Journal** — preprint publication of the work
- **ResearchGate:** [Health Insurance Grouping](https://www.researchgate.net/publication/376410440_Health_Insurance_Grouping)

---

## Authors

| Name | Affiliation (at time of submission) |
|------|---------------------------------------|
| Haris Ahmed Siddiqui | Arizona State University |
| Moaaz Tameer Islam | NUST |
| Muhammad Chaudry | Anglia Ruskin University |

---

## Citation

If you reference this work, cite the ResearchGate publication above or the STEM Fellowship Journal preprint.

---

## License

No license file. Archived academic submission — contact authors for reuse questions.
