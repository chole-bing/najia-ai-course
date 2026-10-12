@echo off
setlocal
cd /d "%~dp0"

set PORT=4173
set URL=http://127.0.0.1:4173/

echo.
echo ============================================================
echo   Najia Tech  /  Zhiyan Workshop
echo   WorkBuddy Full-Chain Teaching  -  Local Preview
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found in PATH. Node 20-24 is required.
  echo         Install Node.js, then run this file again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\vitepress" (
  echo [1/3] Installing dependencies, please wait 3-5 minutes...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install failed. Check network and retry.
    pause
    exit /b 1
  )
) else (
  echo [1/3] Dependencies OK
)

if not exist "docs\.vitepress\dist\index.html" (
  echo [2/3] Building site, please wait 1-2 minutes...
  call npm run docs:build
) else (
  echo [2/3] Build output OK
)

echo [3/3] Starting local server, browser opens in 3 seconds...
echo.
echo       URL: %URL%
echo       Close this window to stop the server.
echo ------------------------------------------------------------

start "" cmd /c "ping -n 3 127.0.0.1 >nul & start %URL%"

call "node_modules\.bin\vitepress.cmd" preview docs --host 127.0.0.1 --port %PORT%

echo.
echo Server stopped.
pause
endlocal
