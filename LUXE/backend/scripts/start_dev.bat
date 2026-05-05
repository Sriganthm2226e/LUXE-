@echo off
REM LUXE Backend Development Server Startup
REM Updated for new professional structure
echo ========================================
echo LUXE Brand Backend Server
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Check if virtual environment exists
if not exist ".venv" (
    echo Creating virtual environment...
    python -m venv .venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call .venv\Scripts\activate.bat
echo.

REM Install/Update dependencies
echo Installing dependencies...
pip install -r requirements.txt
echo.

REM Run database migrations (create tables)
echo Initializing database...
cd scripts
python init_db.py
cd ..
echo.

REM Start the server
echo Starting LUXE Backend Server...
echo Server will be available at http://127.0.0.1:8000
echo API Documentation at http://127.0.0.1:8000/docs
echo.

python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

pause
