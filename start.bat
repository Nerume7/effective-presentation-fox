@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Starting Effective Presentation Platform on port 3000...
node server.js
pause
