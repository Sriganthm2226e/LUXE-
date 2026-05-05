@echo off
REM Quick Start Script - LUXE Backend
REM Updated for new professional structure
echo ========================================
echo LUXE Backend - Quick Start
echo ========================================
echo.

REM Navigate to backend directory
cd /d "%~dp0.."

REM Check if virtual environment exists
if not exist ".venv" (
    echo ERROR: Virtual environment not found!
    echo Please run start_dev.bat first to set up the environment.
    echo.
    pause
    exit /b 1
)

REM Activate virtual environment
call .venv\Scripts\activate.bat

REM Check if database exists, if not create it
if not exist "..\database\luxe_brand.db" (
    echo Database not found. Creating...
    cd scripts
    python init_db.py
    cd ..
    echo.
)

REM Start the server
echo Starting LUXE Backend Server...
echo Server will be available at http://127.0.0.1:8000
echo API Documentation at http://127.0.0.1:8000/docs
echo.
echo Press CTRL+C to stop the server
echo.

python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
