@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Khong tim thay Node.js, dang thu mo may chu PowerShell...
  powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-web.ps1"
  pause
  exit /b %errorlevel%
)
start "" "http://localhost:5173"
node "%~dp0server.mjs"
pause
