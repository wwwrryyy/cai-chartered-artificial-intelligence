# CAI (Chartered AI)

Indian tax planning assistant that extracts salary and deduction details from Form 16s and investment documents, surfaces eligible deductions, and compares the Old vs. New Tax Regimes.

## Structure

- `cai-backend/`: Python backend (`api.py` FastAPI server, `app.py` Streamlit UI, `tax_engine.py` deterministic regime calculator, and `gemma_client.py` model integration using local Ollama or `google-genai`).
- `cai/`: React + Vite frontend connecting to the backend on port `8001`.

## How to Run Locally

Prerequisites: Python 3.10+, Node.js & npm, Tesseract OCR (for image extraction), and a local Ollama model (defaults to `qwen3-vl:4b` via `GEMMA_MODEL`) or `GEMMA_API_KEY` depending on the flow.

### 1. Backend

```bash
cd cai-backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt fastapi uvicorn
uvicorn api:app --host 0.0.0.0 --port 8001 --reload
```

(Alternatively, run the standalone Streamlit app with `streamlit run app.py`.)

### 2. Frontend

```bash
cd cai
npm install
npm run dev
```

Open `http://localhost:5173`.

## License

[Apache 2.0](./LICENSE). Research software only; not certified tax or financial advice.
