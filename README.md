# Aurora_AI

Aurora AI is a multi-surface fitness app with:

.
## Run The Full Stack

From `C:\Users\hp\auroraHealth\Aurora_AI`:

```bat
run_all.bat
```

That starts:

- backend: `run_backend.bat`
- Next web app: `run_web_app.bat`
- Streamlit studio: `run_frontend.bat`

## Run Individually

Backend:

```bat
run_backend.bat
```

Next.js web app:

```bat
run_web_app.bat
```

Streamlit studio:

```bat
run_frontend.bat
```

## Notes

- The Next app uses the backend base URL from `web_app/.env.local`.
- The frontend auto-creates and reuses a local demo account when Clerk is not configured.
- Backend tests can be run with:

```powershell
$env:PYTHONPATH='C:\Users\hp\auroraHealth\Aurora_AI'; pytest -q tests
```
