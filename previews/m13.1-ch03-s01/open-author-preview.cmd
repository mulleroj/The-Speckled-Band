@echo off
setlocal
pushd "%~dp0..\.."
start "The Baker Street Cases local preview server" cmd /k "cd /d ""%CD%"" && npm start"
for /l %%I in (1,1,15) do (
  powershell -NoProfile -Command "try { $response = Invoke-WebRequest -Uri 'http://127.0.0.1:4173/previews/m13.1-ch03-s01/index.html' -TimeoutSec 1; if ($response.StatusCode -eq 200 -and $response.Content.Contains('This page does not unlock Chapter III')) { exit 0 }; exit 1 } catch { exit 1 }" >nul 2>nul
  if not errorlevel 1 goto openPreview
  timeout /t 1 /nobreak >nul
)
echo The local preview server did not respond on port 4173. Check the server window for an error.
pause
popd
exit /b 1

:openPreview
start "" "http://127.0.0.1:4173/previews/m13.1-ch03-s01/index.html"
popd
endlocal
