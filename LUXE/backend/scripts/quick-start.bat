@echo off
REM LUXE Backend - Quick Start (Node.js)
REM Updated for Node.js/Express
echo ========================================
echo LUXE Backend - Quick Start (Node.js)
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Check if node_modules exists
if not exist "node_modules" (
    echo Node modules not found. Installing dependencies...
    call npm install
    echo.
)

REM Check if database exists, if not create it
if not exist "..\database\luxe_brand.db" (
    echo Database not found. Creating...
    node scripts\init-db.js
    echo.
)

REM Start the server
echo Starting LUXE Backend Server (Node.js)...
echo Server will be available at http://127.0.0.1:8000
echo.
echo Press CTRL+C to stop the server
echo.

node app\server.js
