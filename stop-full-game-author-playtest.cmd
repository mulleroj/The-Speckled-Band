@echo off
setlocal
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\stop-full-game-author-playtest.ps1"
exit /b %ERRORLEVEL%
