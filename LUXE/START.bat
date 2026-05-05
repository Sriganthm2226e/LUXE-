@echo off
REM LUXE - Complete Application Startup (Node.js)
echo ========================================
echo LUXE - Starting Application
echo ========================================
echo.

REM Start Backend (Node.js)
echo [1/2] Starting Backend (Node.js)...
cd backend\scripts
start "LUXE Backend" cmd /k "call start.bat"
cd ..\..
echo.

REM Start Frontend (Served by Node.js now)
echo [2/2] Launching Browser...
timeout /t 2 /nobreak >nul
start http://127.0.0.1:5500/
echo.

echo ========================================
echo LUXE Application Started!
echo ========================================
echo.
echo Backend/Frontend: http://127.0.0.1:5500
echo.
pause
