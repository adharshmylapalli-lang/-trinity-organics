@echo off
setlocal enabledelayedexpansion
echo ===================================================
echo Stopping Trinity Organics Background Server
echo ===================================================
echo.

:: Default port
set PORT=5000

:: Parse port from backend/.env if it exists
if exist "%~dp0backend\.env" (
    for /f "usebackq tokens=1,2 delims==" %%I in ("%~dp0backend\.env") do (
        if "%%I"=="PORT" (
            set PORT=%%J
            :: Trim whitespace if any
            set PORT=!PORT: =!
        )
    )
)

echo Scanning port %PORT% for running server process...

powershell -NoProfile -ExecutionPolicy Bypass -Command "$pids = Get-NetTCPConnection -LocalPort %PORT% -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique; if ($pids) { foreach ($targetPid in $pids) { Stop-Process -Id $targetPid -Force; Write-Host 'Successfully stopped server process (PID: '$targetPid')'; } } else { Write-Host 'No active server process found listening on port %PORT%.'; }"

echo.
echo Operation complete.
echo.
pause
