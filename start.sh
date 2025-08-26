#!/bin/bash

echo "🚀 Запуск WebTechSolution..."
echo "================================"

# Проверка Node.js
echo "📦 Проверка Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен"
    echo "💡 Установите Node.js с https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js найден"

# Проверка npm
echo "📦 Проверка npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен"
    exit 1
fi
echo "✅ npm найден"

# Проверка Python
echo "🐍 Проверка Python..."
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    echo "❌ Python не установлен"
    echo "💡 Установите Python с https://python.org/"
    exit 1
fi
echo "✅ Python найден"

echo ""
echo "🔧 Установка зависимостей..."
if [ ! -d "node_modules" ]; then
    echo "📦 Устанавливаю frontend зависимости..."
    npm install
else
    echo "✅ Frontend зависимости уже установлены"
fi

echo ""
echo "🚀 Запуск проекта..."
echo ""
echo "📱 Frontend будет доступен на: http://localhost:3000"
echo "🐍 Backend будет доступен на: http://localhost:8000"
echo ""
echo "💡 Для остановки нажмите Ctrl+C в каждом терминале"
echo ""

# Запуск frontend в фоне
echo "🌐 Запускаю frontend..."
npm run dev &

# Запуск backend в фоне
echo "🐍 Запускаю backend..."
cd backend
python manage.py runserver &
cd ..

echo ""
echo "✅ Проект запущен! Откройте http://localhost:3000 в браузере"
echo ""

# Ожидание
wait
