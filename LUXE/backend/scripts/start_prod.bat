@echo off
REM LUXE Production Server Startup Script
echo ========================================
echo LUXE Brand Production Server
echo ========================================
echo.

REM Activate virtual environment
call .venv\Scripts\activate.bat

REM Start production server with optimized settings
echo Starting production server...
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

pause
