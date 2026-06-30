@echo off
echo ===================================================
echo Auto-Startup Installer for Trinity Organics
echo ===================================================
echo.
echo [1] Install Auto-Startup (Run website on login)
echo [2] Uninstall Auto-Startup (Remove from startup list)
echo [3] Exit
echo.
set /p CHOICE="Enter choice (1-3): "

set SHORTCUT_PATH=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\TrinityOrganics.lnk
set TARGET_PATH=%~dp0start-website.vbs
set WORK_DIR=%~dp0

if "%CHOICE%"=="1" (
    echo.
    echo Registering %TARGET_PATH% to run on Windows login...
    powershell -NoProfile -ExecutionPolicy Bypass -Command ^
        "$WshShell = New-Object -ComObject WScript.Shell;" ^
        "$Shortcut = $WshShell.CreateShortcut('%SHORTCUT_PATH%');" ^
        "$Shortcut.TargetPath = '%TARGET_PATH%';" ^
        "$Shortcut.WorkingDirectory = '%WORK_DIR%';" ^
        "$Shortcut.Description = 'Starts Trinity Organics eCommerce Server in the background';" ^
        "$Shortcut.Save();" ^
        "if (Test-Path '%SHORTCUT_PATH%') {" ^
        "    Write-Host 'Success: Startup shortcut installed successfully!' -ForegroundColor Green;" ^
        "} else {" ^
        "    Write-Host 'Error: Failed to install startup shortcut.' -ForegroundColor Red;" ^
        "}"
)

if "%CHOICE%"=="2" (
    echo.
    if exist "%SHORTCUT_PATH%" (
        del /q "%SHORTCUT_PATH%"
        echo Success: Startup shortcut removed.
    ) else (
        echo Info: Startup shortcut is not currently installed.
    )
)

echo.
pause
