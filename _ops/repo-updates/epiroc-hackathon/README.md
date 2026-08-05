# What's Your ETA?

Last-mile delivery optimization — Epiroc AI & Data Hackathon (December 2024).

Predict transit times from historical shipment data, explore lanes on a map, and run what-if comparisons in a Streamlit dashboard. Built for the [Epiroc Last-Mile Delivery Optimization hackathon](https://cillers.com/hackathons/epiroc-last-mile-delivery-optimization-ai-data-hackathon).

---

## Status (2026-08-05)

**Active — feature-complete hackathon submission.**

Pipeline notebooks, trained model artifacts (when generated locally), and the Streamlit app are kept here as a reference implementation. Raw data and large outputs are gitignored; place `last-mile-data.csv` in `Dataset/` before running the pipeline.

Evaluation metrics are recorded in `notebooks/Model_Notebook.ipynb` output cells — run the notebook on your data rather than relying on stale numbers.

---

## Overview

The hackathon asked teams to improve last-mile delivery reliability through:

1. **Lead time prediction** — estimate transit hours from carrier, lane, distance, and temporal features
2. **Anomaly identification** — surface data quality issues and unusual delivery patterns in EDA
3. **Intuitive UX** — interactive exploration for root-cause investigation
4. **Business impact analysis** — feature importance to guide where optimization effort matters

This repo implements an XGBoost regressor for ETA prediction and a multi-page Streamlit dashboard (lane map, simulator, model explainer, manager view).

---

## Project structure

```
epiroc-hackathon/
├── app/                        # Streamlit dashboard
│   ├── streamlit_app.py            # Home page
│   ├── pages/                      # Lane Explorer, ETA Simulator, Model Explainer, Manager Page
│   ├── utils/                      # Data loading, predictions, maps, SHAP helpers
│   └── data/                       # ZIP3 coordinate reference data
├── notebooks/                  # Run in order
│   ├── EDA_Notebook.ipynb
│   ├── ETL_Notebook.ipynb
│   └── Model_Notebook.ipynb
├── src/                        # Shared ETL utilities
├── documents/                  # Competition notes and EDA summaries
├── Dataset/                    # Place last-mile-data.csv here (gitignored)
└── outputs/                    # Processed features, models, graphs (gitignored)
```

See `documents/README_DIRECTORY_STRUCTURE.md` and `documents/DIRECTORY_STRUCTURE.md` for fuller layout notes.

---

## Quick start

### 1. Clone and install

```bash
git clone https://github.com/Injoker645/epiroc-hackathon
cd epiroc-hackathon
pip install -r requirements.txt
```

Download the competition dataset from the [Cillers CDN](https://cdn.cillers.com/datasets/epiroc/last-mile-data.csv) and save it as `Dataset/last-mile-data.csv`. Column definitions: [PDF](https://cdn.cillers.com/datasets/epiroc/last-mile-column-descriptions.pdf).

### 2. Run the pipeline

```bash
jupyter notebook notebooks/EDA_Notebook.ipynb    # optional exploration
jupyter notebook notebooks/ETL_Notebook.ipynb  # feature engineering
jupyter notebook notebooks/Model_Notebook.ipynb  # train model + importance
```

### 3. Launch the dashboard

```bash
cd app
pip install -r requirements.txt
streamlit run streamlit_app.py
```

Open http://localhost:8501.

---

## Dashboard pages

| Page | Purpose |
|------|---------|
| **Lane Explorer** | US map of shipping lanes, filterable by state; colour-coded by historical on-time performance |
| **ETA Simulator** | Cascading filters (origin state → destination state → distance bucket) to compare carrier options |
| **Model Explainer** | Permutation importance and category breakdown |
| **Manager Page** | Year-over-year summary metrics |

---

## Modelling notes

**Target:** `actual_transit_hours = (actual_delivery - actual_ship)` in hours.

**Feature groups:** temporal (holidays, season, day of week), carrier history, lane history, state-pair routes, distance transforms. Historical aggregates use expanding windows with `.shift(1)` to avoid leakage — see `documents/DATA_LEAKAGE_FIX.md`.

**Algorithm:** XGBoost regressor with permutation importance for explainability.

**ZIP routing:** 3-digit ZIP prefixes mapped to states via `pgeocode`; regenerate coordinates with `app/data/generate_zip_coords.py` if needed.

---

## Documentation

| File | Contents |
|------|----------|
| `documents/COMPETITION_DETAILS.md` | Full hackathon brief and evaluation criteria |
| `documents/QUICK_SUMMARY.md` | Dataset facts and challenge framing |
| `documents/EDA_SUMMARY.md` | Exploratory findings |
| `documents/DATA_LEAKAGE_FIX.md` | How historical features avoid target leakage |
| `documents/IMPROVEMENTS.md` | Post-hackathon refinement notes |

---

## License

Built for the Epiroc Last-Mile Delivery Optimization AI & Data Hackathon. No separate license file — treat as portfolio reference code.
