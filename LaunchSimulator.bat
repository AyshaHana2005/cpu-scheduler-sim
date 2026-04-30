@echo off
TITLE Nexus CPU Scheduler Simulator
echo.
echo ==========================================
echo   NEXUS CPU SCHEDULER SIMULATOR
echo   Energy-Aware DVFS Engine v1.0
echo ==========================================
echo.
echo Starting development server...
echo.
npm run dev -- --open
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Failed to start the server. 
    echo Please make sure Node.js is installed and "npm install" has been run.
    pause
)
