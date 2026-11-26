@echo off
chcp 65001 >nul
title SkyClimb V4 3D — Engel Koşusu (TikTok LIVE + Parti Modu)
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo [HATA] .venv sanal ortami bulunamadi!
    echo Kurulum icin: python -m venv .venv ^&^& .venv\Scripts\pip.exe install -r requirements.txt
    pause
    exit /b 1
)

if not exist "frontend\overlay\dist\runner3d.bundle.js" (
    echo [UYARI] 3D bundle bulunamadi. Derlemek icin once build.bat calistirin.
    echo         Gecici olarak 2D yedek sahne calisabilir.
)

echo ==================================================
echo   SkyClimb V4 3D — Engel Kosusu Baslatiliyor...
echo   OBS Overlay     : http://127.0.0.1:8000/
echo   Yayinci Studyosu: http://127.0.0.1:8000/control
echo   Mobil Parti Modu: http://127.0.0.1:8000/play
echo   Kapatmak icin bu pencereyi kapatin veya CTRL+C basin.
echo ==================================================

start "" cmd /c "timeout /t 2 /nobreak >nul && start "" "http://127.0.0.1:8000/control""

:loop
".venv\Scripts\python.exe" -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
if %errorlevel% neq 0 (
    echo [UYARI] Sunucu beklenmedik sekilde kapandi. 2 saniye icinde yeniden baslatiliyor...
    timeout /t 2 /nobreak >nul
    goto loop
)
pause
