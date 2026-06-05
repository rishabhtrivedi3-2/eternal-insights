Backend dependency and update instructions

Install dependencies into a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Upgrade all packages to the latest compatible versions:

```powershell
# After activating the venv
pip install --upgrade -r requirements.txt
# or upgrade individually
pip install --upgrade qdrant-client sentence-transformers pypdf google-genai fastapi uvicorn python-dotenv pydantic
```

If you prefer using pip-tools to pin resolved versions:

```powershell
pip install pip-tools
pip-compile --output-file=requirements.txt requirements.in
```

Notes:
- `qdrant-client` may change API between versions; if you rely on `check_compatibility`, consider keeping it configurable in `app/config.py`.
