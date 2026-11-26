@echo off
cd /d "%~dp0"
echo Installing exact pinned Three.js + esbuild packages...
call npm.cmd ci
if %errorlevel% neq 0 (
    echo [ERROR] npm.cmd ci failed!
    exit /b 1
)
echo Building 3D runner bundle...
call npm.cmd run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed!
    exit /b 1
)
echo Build complete: frontend\overlay\dist\runner3d.bundle.js
