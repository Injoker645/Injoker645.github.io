# GAIA Hackathon — Empower-Medica

Incomplete prototype from **GAIA 2024** (Generative AI hackathon). Intended as a Streamlit chat front-end for a fine-tuned Google Generative AI model.

---

## Status (archived 2026-08-05)

**Archived — stub only, not runnable without secrets and a tuned model endpoint.**

This repo was never finished. What exists:

| File | State |
|------|-------|
| `main.py` | Streamlit UI skeleton calling `genai.GenerativeModel("tunedModels/empower-medica-chatbot--kuwtcvdjyalv")` via `st.secrets` |
| `requirements.txt` | `streamlit`, `google-generativeai`, `python-dotenv` |
| `Dockerfile` | References `myapp.py` (does not exist) — copy-paste error, not fixed |

There is no README in the upstream repo, no tests, and no deployment config that matches the code. For the venture placeholder repo, see [`empower-medica`](https://github.com/Injoker645/empower-medica).

---

## What it was meant to do

1. Accept a user question in a Streamlit text input
2. Send it to a tuned Gemini model with conversation history
3. Display the model reply with simple CSS bubble animation

It depends on a private API key and a model ID that lived in Streamlit Cloud secrets during development.

---

## Do not expect

- Working Docker build
- Documented setup steps that match the file tree
- Production-ready error handling or auth

---

## Related repos

- [`empower-medica`](https://github.com/Injoker645/empower-medica) — reserved for entrepreneurship / venture materials (currently Streamlit hello placeholder)

---

## Author

Moaaz Tameer Islam ([@Injoker645](https://github.com/Injoker645))
