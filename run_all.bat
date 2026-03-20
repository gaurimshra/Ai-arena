@echo off
setlocal
cd /d %~dp0

echo Starting Aurora backend on http://127.0.0.1:8000
start "Aurora Backend" cmd /k "cd /d %~dp0 && run_backend.bat"

echo Starting Aurora Next app on http://127.0.0.1:3000
start "Aurora Next App" cmd /k "cd /d %~dp0 && run_web_app.bat"

echo Starting Aurora Streamlit studio on http://127.0.0.1:8501
start "Aurora Streamlit Studio" cmd /k "cd /d %~dp0 && run_frontend.bat"

echo.
echo Aurora stack launch requested.
echo Backend:  http://127.0.0.1:8000
echo Next app: http://127.0.0.1:3000
echo Studio:   http://127.0.0.1:8501
