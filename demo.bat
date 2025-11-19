@echo off
REM Restaurant Finder Dashboard - Demo Mode Script (Windows)
REM This script sets up and runs the demo version of the application

echo =========================================
echo Restaurant Finder Dashboard - DEMO
echo =========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js detected
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo Failed to install dependencies
        pause
        exit /b 1
    )
    echo Dependencies installed
    echo.
)

REM Set demo mode environment variable
set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=DEMO_MODE

echo =========================================
echo DEMO MODE ACTIVE
echo =========================================
echo.
echo Features available in demo mode:
echo   - 6 restaurants in San Francisco
echo   - Realistic reviews and ratings
echo   - AI-powered dish analysis
echo   - Full UI functionality
echo.
echo To use real Google Places data:
echo   1. Get an API key from console.cloud.google.com
echo   2. Add it to .env.local
echo   3. Run 'npm run dev' instead
echo.
echo =========================================
echo.
echo Starting development server...
echo Open http://localhost:3000 in your browser
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the development server
call npm run dev
