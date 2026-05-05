@echo off
REM LUXE Complete Application Startup Script (Node.js Backend)
echo ========================================
echo LUXE Brand - Complete Application Startup
echo ========================================
echo.

REM Start Backend Server (Node.js)
echo [1/2] Starting Backend Server (Node.js)...
cd backend\scripts
start "LUXE Backend (Node.js)" cmd /k "call quick-start.bat"
cd ..\..
echo Backend server starting in new window...
echo.

REM Wait for backend to initialize
echo Waiting for backend to initialize (10 seconds)...
timeout /t 10 /nobreak >nul
echo.

REM Start Frontend Server
echo [2/2] Starting Frontend Server...
cd frontend
start "LUXE Frontend" cmd /k "python -m http.server 5500"
cd ..
echo Frontend server starting in new window...
echo.

echo ========================================
echo LUXE Application Started Successfully!
echo ========================================
echo.
echo Backend API (Node.js): http://127.0.0.1:8000
echo Frontend: http://127.0.0.1:5500
echo.
echo Press any key to open the application in your browser...
pause >nul

REM Open browser
start http://127.0.0.1:5500/pages/index.html

echo.
echo Application is running!
echo Close the backend and frontend windows to stop the servers.
echo.
pause
