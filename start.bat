@echo off
chcp 65001 >nul
title SkyClimb V3 — Sabotaj Kulesi (TikTok LIVE + Parti Modu)
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo [HATA] .venv sanal ortami bulunamadi!
    echo Kurulum icin: python -m venv .venv ^&^& .venv\Scripts\pip.exe install -r requirements.txt
    pause
    exit /b 1
)

echo ==================================================
echo   SkyClimb V3 — Sabotaj Kulesi Baslatiliyor...
echo   OBS Overlay     : http://127.0.0.1:8000/
echo   Yayinci Studyosu: http://127.0.0.1:8000/control
echo   Mobil Parti Modu: http://127.0.0.1:8000/play
echo   Kapatmak icin bu pencereyi kapatin veya CTRL+C basin.
echo ==================================================

start "" "http://127.0.0.1:8000/control"

:loop
".venv\Scripts\python.exe" -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
if %errorlevel% neq 0 (
    echo [UYARI] Sunucu beklenmedik sekilde kapandi. 2 saniye icinde yeniden baslatiliyor...
    timeout /t 2 /nobreak >nul
    goto loop
)
pause
