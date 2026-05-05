@echo off
REM Cleanup Script - Remove Duplicate Files
REM Run this after closing all editors and file explorers
echo ========================================
echo LUXE - Cleanup Duplicate Files
echo ========================================
echo.
echo This script will remove old duplicate files that have been
echo reorganized into the new professional structure.
echo.
echo IMPORTANT: Close all editors and file explorers before running!
echo.
pause

echo.
echo [1/3] Removing old documentation files from root...
del /F /Q "REORGANIZATION_PLAN.md" 2>nul
echo Done.

echo.
echo [2/3] Removing old backend files...
del /F /Q "backend\main.py" 2>nul
del /F /Q "backend\config.py" 2>nul
del /F /Q "backend\database.py" 2>nul
del /F /Q "backend\models.py" 2>nul
del /F /Q "backend\schemas.py" 2>nul
del /F /Q "backend\auth.py" 2>nul
del /F /Q "backend\__init__.py" 2>nul
del /F /Q "backend\init_db.py" 2>nul
del /F /Q "backend\seed_db.py" 2>nul
del /F /Q "backend\test_auth.py" 2>nul
del /F /Q "backend\test_db.py" 2>nul
del /F /Q "backend\start_server.bat" 2>nul
del /F /Q "backend\start_production.bat" 2>nul
del /F /Q "backend\quick_start.bat" 2>nul
del /F /Q "backend\.env.example" 2>nul
del /F /Q "backend\.gitignore" 2>nul
del /F /Q "backend\README.md" 2>nul
del /F /Q "backend\PRODUCTION_CHECKLIST.md" 2>nul
del /F /Q "backend\IMPORT_FIX.md" 2>nul
del /F /Q "backend\luxe_brand.db" 2>nul
echo Done.

echo.
echo [3/3] Removing old LUXE frontend folder...
echo (This may fail if files are in use - close all editors first)
rmdir /S /Q "LUXE" 2>nul
if exist "LUXE" (
    echo.
    echo WARNING: Could not delete LUXE folder - files may be in use.
    echo Please close all editors and file explorers, then run this script again.
    echo.
) else (
    echo Done.
)

echo.
echo ========================================
echo Cleanup Complete!
echo ========================================
echo.
echo Your project now only contains the new professional structure:
echo   - docs/          (Documentation)
echo   - backend/       (Backend API)
echo   - frontend/      (Frontend App)
echo   - database/      (Database files)
echo   - scripts/       (Project scripts)
echo.
echo All duplicate files have been removed.
echo.
pause
