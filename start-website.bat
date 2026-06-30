@echo off
echo ===================================================
echo Starting Trinity Organics Background Server
echo ===================================================
echo.
echo Launching server invisibly in the background...

wscript.exe "%~dp0start-website.vbs"

echo.
echo Startup command sent.
echo.
echo - To check status: double-click check-status.bat
echo - To stop website: double-click stop-website.bat
echo.
pause
