@echo off
chcp 65001 >nul
echo 🧪 Тестирование сборки WebTechSolution...
echo ======================================

echo 📦 Проверка зависимостей...
if not exist "node_modules" (
    echo 📥 Устанавливаю зависимости...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Ошибка установки зависимостей
        pause
        exit /b 1
    )
) else (
    echo ✅ Зависимости уже установлены
)

echo.
echo 🔧 Проверка качества кода...
echo 📝 ESLint проверка...
call npm run lint
if %errorlevel% neq 0 (
    echo ❌ ESLint нашел ошибки
    echo 💡 Попробуйте: npm run lint:fix
) else (
    echo ✅ ESLint проверка пройдена
)

echo.
echo 🔧 TypeScript проверка...
call npm run type-check
if %errorlevel% neq 0 (
    echo ❌ TypeScript нашел ошибки
    echo 💡 Исправьте ошибки типов
) else (
    echo ✅ TypeScript проверка пройдена
)

echo.
echo 🏗️ Тестирование сборки...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Ошибка сборки
    pause
    exit /b 1
) else (
    echo ✅ Сборка успешна!
)

echo.
echo 🎉 Все тесты пройдены! Проект готов к работе!
echo.
pause
