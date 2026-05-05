@echo off
REM LUXE Backend - Node.js Quick Start
echo ========================================
echo LUXE Backend - Node.js Server
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Start the server
echo Starting Node.js server...
echo Server: http://127.0.0.1:5500
echo.
echo Press CTRL+C to stop
echo.

node app\server.js

pause
