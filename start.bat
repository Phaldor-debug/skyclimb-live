@echo off
chcp 65001 >nul
title SkyClimb — Sabotaj Kulesi (TikTok LIVE)
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo [HATA] .venv sanal ortami bulunamadi!
    echo Kurulum icin: python -m venv .venv ^&^& .venv\Scripts\pip.exe install -r requirements.txt
    pause
    exit /b 1
)

echo ==================================================
echo   SkyClimb — Sabotaj Kulesi Baslatiliyor...
echo   OBS Overlay   : http://127.0.0.1:8000/
echo   Kontrol Paneli: http://127.0.0.1:8000/control
echo   Kapatmak icin bu pencereyi kapatin veya CTRL+C basin.
echo ==================================================

start "" "http://127.0.0.1:8000/control"
".venv\Scripts\python.exe" -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
pause
