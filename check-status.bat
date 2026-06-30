@echo off
setlocal enabledelayedexpansion
echo ===================================================
echo Checking Trinity Organics Background Server Status
echo ===================================================
echo.

:: Default port
set PORT=5000

:: Parse port from backend/.env if it exists
if exist "%~dp0backend\.env" (
    for /f "usebackq tokens=1,2 delims==" %%I in ("%~dp0backend\.env") do (
        if "%%I"=="PORT" (
            set PORT=%%J
            set PORT=!PORT: =!
        )
    )
)

echo Target Port: %PORT%
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "$conn = Get-NetTCPConnection -LocalPort %PORT% -ErrorAction SilentlyContinue;" ^
    "if ($conn) {" ^
    "    $serverPid = $conn[0].OwningProcess;" ^
    "    $proc = Get-Process -Id $serverPid -ErrorAction SilentlyContinue;" ^
    "    $procName = if ($proc) { $proc.ProcessName } else { 'Unknown' };" ^
    "    Write-Host 'STATUS: [RUNNING]' -ForegroundColor Green;" ^
    "    Write-Host 'Listening Port: %PORT%';" ^
    "    Write-Host 'Process Name:   '$procName;" ^
    "    Write-Host 'Process PID:    '$serverPid;" ^
    "    Write-Host '';" ^
    "    Write-Host 'Testing Server Endpoints...';" ^
    "    try {" ^
    "        $apiUrl = 'http://localhost:%PORT%/api';" ^
    "        $apiResponse = Invoke-WebRequest -Uri $apiUrl -UseBasicParsing -TimeoutSec 5;" ^
    "        $apiStatus = [int]$apiResponse.StatusCode;" ^
    "        Write-Host '  - API Check ('$apiUrl'): SUCCESS (Status '$apiStatus')' -ForegroundColor Green;" ^
    "        Write-Host '    Response Content: ' $apiResponse.Content.Trim();" ^
    "    } catch {" ^
    "        Write-Host '  - API Check ('$apiUrl'): FAILED' -ForegroundColor Red;" ^
    "        Write-Host '    Error: ' $_.Exception.Message;" ^
    "    }" ^
    "    try {" ^
    "        $homeUrl = 'http://localhost:%PORT%/';" ^
    "        $homeResponse = Invoke-WebRequest -Uri $homeUrl -UseBasicParsing -TimeoutSec 5;" ^
    "        $homeStatus = [int]$homeResponse.StatusCode;" ^
    "        Write-Host '  - Web Server Check ('$homeUrl'): SUCCESS (Status '$homeStatus')' -ForegroundColor Green;" ^
    "        if ($homeResponse.Content -match '<title>(.*?)</title>') { Write-Host '    Page Title: ' $Matches[1]; }" ^
    "    } catch {" ^
    "        Write-Host '  - Web Server Check ('$homeUrl'): FAILED' -ForegroundColor Red;" ^
    "        Write-Host '    Error: ' $_.Exception.Message;" ^
    "    }" ^
    "} else {" ^
    "    Write-Host 'STATUS: [STOPPED] (No process listening on port %PORT%)' -ForegroundColor Red;" ^
    "}"

echo.
pause
