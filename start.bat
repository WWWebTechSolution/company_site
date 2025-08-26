@echo off
chcp 65001 >nul
echo 🚀 Запуск WebTechSolution...
echo ================================

echo 📦 Проверка Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js не установлен
    echo 💡 Установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js найден

echo 📦 Проверка npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm не установлен
    pause
    exit /b 1
)
echo ✅ npm найден

echo 🐍 Проверка Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python не установлен
    echo 💡 Установите Python с https://python.org/
    pause
    exit /b 1
)
echo ✅ Python найден

echo.
echo 🔧 Установка зависимостей...
if not exist "node_modules" (
    echo 📦 Устанавливаю frontend зависимости...
    npm install
) else (
    echo ✅ Frontend зависимости уже установлены
)

echo.
echo 🚀 Запуск проекта...
echo.
echo 📱 Frontend будет доступен на: http://localhost:3000
echo 🐍 Backend будет доступен на: http://localhost:8000
echo.
echo 💡 Для остановки нажмите Ctrl+C в каждом терминале
echo.

echo 🌐 Запускаю frontend...
start "Frontend" cmd /k "npm run dev"

echo 🐍 Запускаю backend...
start "Backend" cmd /k "cd backend && python manage.py runserver"

echo.
echo ✅ Проект запущен! Откройте http://localhost:3000 в браузере
echo.
pause

