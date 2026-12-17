@echo off
title Fuel Consumption Analysis - Launcher
echo ============================================================
echo   FUEL CONSUMPTION ANALYSIS - Starting both servers
echo ============================================================
echo.

echo [1/2] Flask backend   -^> http://localhost:5000
start "Fuel-Backend" cmd /k "cd /d %~dp0backend && ..\venv\Scripts\python.exe app.py"

echo [2/2] React frontend  -^> http://localhost:3000
start "Fuel-Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Servers are starting in two new windows titled "Fuel-Backend"
echo and "Fuel-Frontend". Open http://localhost:3000 in your browser.
echo Backend health check: http://localhost:5000/api/health
echo Close the two "Fuel-*" windows to stop the servers.
echo.
pause
