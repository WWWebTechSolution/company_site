@echo off
chcp 65001 >nul
title DevCore Django Backend

echo.
echo ========================================
echo    DevCore Django Backend Server
echo ========================================
echo.

:: Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://python.org
    pause
    exit /b 1
)

echo ✅ Python found
python --version

:: Check if virtual environment exists
if not exist "venv" (
    echo.
    echo 🔧 Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo ❌ Failed to create virtual environment
        pause
        exit /b 1
    )
    echo ✅ Virtual environment created
)

:: Activate virtual environment
echo.
echo 🔄 Activating virtual environment...
call venv\Scripts\activate.bat

:: Install dependencies
echo.
echo 📦 Installing dependencies...
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed

:: Run Django migrations
echo.
echo 🗄️  Setting up database...
python manage.py migrate --run-syncdb
if errorlevel 1 (
    echo ❌ Failed to run migrations
    pause
    exit /b 1
)
echo ✅ Database setup complete

:: Start Django server
echo.
echo 🚀 Starting Django development server...
echo.
echo 📍 Server will be available at: http://localhost:5000
echo 🔗 API endpoints: http://localhost:5000/api/
echo 📊 Health check: http://localhost:5000/api/health/
echo.
echo ⏹️  Press Ctrl+C to stop the server
echo ========================================
echo.

python run_django.py

echo.
echo ⏹️  Server stopped
pause











