@echo off
REM LUXE Backend Development Server Startup (Node.js)
echo ========================================
echo LUXE Brand Backend Server (Node.js)
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Install dependencies
echo Installing dependencies...
call npm install
echo.

REM Initialize database
echo Initializing database...
node scripts\init-db.js
echo.

REM Start the server with nodemon for auto-reload
echo Starting LUXE Backend Server (Node.js)...
echo Server will be available at http://127.0.0.1:8000
echo.

npm run dev

pause
