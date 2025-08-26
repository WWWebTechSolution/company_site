# 🐍 DevCore Django Backend

Современный Django REST API backend для DevCore IT Website.

## 🚀 Быстрый запуск

### Вариант 1: Автоматический запуск (рекомендуется)
1. **Дважды кликните** на файл `start.bat`
2. Дождитесь установки зависимостей и запуска сервера
3. Откройте браузер: **http://localhost:5000/api/health/**

### Вариант 2: Ручной запуск
```bash
# 1. Создать виртуальное окружение
python -m venv venv

# 2. Активировать виртуальное окружение
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# 3. Установить зависимости
pip install -r requirements.txt

# 4. Запустить миграции
python manage.py migrate

# 5. Запустить сервер
python run_django.py
```

## 🌐 Доступные URL

- **🔧 API Root:** http://localhost:5000/
- **📊 Health Check:** http://localhost:5000/api/health/
- **🚀 Projects:** http://localhost:5000/api/projects/
- **🔧 Services:** http://localhost:5000/api/services/
- **📁 Cases:** http://localhost:5000/api/cases/
- **📞 Contacts:** http://localhost:5000/api/contacts/
- **🔐 Auth:** http://localhost:5000/api/auth/
- **🤖 AI:** http://localhost:5000/api/ai/

## 📡 API Endpoints

### Health Check
```http
GET /api/health/
```

### Projects
```http
GET /api/projects/          # Список проектов
GET /api/projects/{id}/     # Детали проекта
```

### Services
```http
GET /api/services/          # Список услуг
GET /api/services/{id}/     # Детали услуги
```

### Cases
```http
GET /api/cases/             # Список кейсов
GET /api/cases/{id}/        # Детали кейса
```

### Contacts
```http
GET /api/contacts/          # Информация о контактах
POST /api/contacts/         # Отправка формы контактов
```

### Auth
```http
GET /api/auth/              # Информация об аутентификации
POST /api/auth/login/       # Вход в систему
POST /api/auth/register/    # Регистрация
```

### AI
```http
GET /api/ai/                # Информация об AI функциях
POST /api/ai/generate/      # Генерация контента
```

## 🛠 Технологии

- **Django 5.0.2** - веб-фреймворк
- **Django REST Framework 3.15.0** - API фреймворк
- **Django CORS Headers 4.3.1** - CORS поддержка
- **Python-dotenv 1.0.0** - переменные окружения
- **Pillow 10.2.0** - обработка изображений

## 📁 Структура проекта

```
backend/
├── devcore/              # Основной проект Django
│   ├── __init__.py
│   ├── settings.py       # Настройки проекта
│   ├── urls.py          # Главные URL
│   ├── wsgi.py          # WSGI конфигурация
│   └── asgi.py          # ASGI конфигурация
├── api/                  # API приложение
│   ├── __init__.py
│   ├── apps.py          # Конфигурация приложения
│   ├── urls.py          # API URL
│   └── views.py         # API views
├── requirements.txt      # Python зависимости
├── manage.py            # Django management
├── run_django.py        # Скрипт запуска
├── start.bat            # Windows запуск
└── README-DJANGO.md     # Документация
```

## 🔧 Настройка

### Переменные окружения
Создайте файл `.env` в папке `backend/`:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
FRONTEND_URL=http://localhost:3000
```

### База данных
Проект настроен для работы **без базы данных** с использованием mock data. 
Если нужна база данных, измените настройки в `devcore/settings.py`.

## 🧪 Тестирование

### Тест API через браузер
1. Откройте http://localhost:5000/api/health/
2. Проверьте другие endpoints

### Тест через curl
```bash
# Health check
curl http://localhost:5000/api/health/

# Projects
curl http://localhost:5000/api/projects/

# Services
curl http://localhost:5000/api/services/
```

## 🚀 Запуск с Frontend

Для запуска полного стека (Django + Next.js):
1. **Дважды кликните** на файл `../start.bat` (в корневой папке проекта)
2. Откроются 2 окна командной строки
3. Frontend: http://localhost:3000
4. Backend: http://localhost:5000

## ⏹️ Остановка

- **В каждом окне командной строки** нажмите **Ctrl+C**
- **Или просто закройте** окна командной строки

## 🔍 Отладка

### Логи Django
Логи выводятся в консоль. Для более подробных логов измените `DEBUG=True` в `.env`.

### Проверка статуса
```bash
curl http://localhost:5000/api/health/
```

## 📝 Mock Data

Все данные хранятся в памяти в виде Python словарей в файле `api/views.py`. 
Для изменения данных отредактируйте соответствующие переменные:
- `MOCK_PROJECTS`
- `MOCK_SERVICES` 
- `MOCK_CASES`

---

**🎉 Готово! Django backend успешно запущен и готов к работе!**
