@echo off
cd /d "%~dp0"
echo Starting career-guidance-platform at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.
"C:\Program Files\nodejs\npm.cmd" run dev
