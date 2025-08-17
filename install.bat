@echo off
echo Installing Family Manager App dependencies...
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed or not in PATH
    pause
    exit /b 1
)

echo Installing npm packages...
npm install

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install dependencies
    echo Please check your internet connection and try again
    pause
    exit /b 1
)

echo.
echo Installation complete!
echo.
echo To start the app, run: npm start
echo.
echo Then:
echo - Press 'i' for iOS simulator
echo - Press 'a' for Android emulator
echo - Scan QR code with Expo Go app on your phone
echo.
pause
