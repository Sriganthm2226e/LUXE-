@echo off
REM LUXE Backend Production Server Startup (Node.js)
echo ========================================
echo LUXE Backend - Production Mode (Node.js)
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Install production dependencies only
echo Installing production dependencies...
call npm install --production
echo.

REM Start the server
echo Starting LUXE Backend Server (Production)...
echo.

npm start
