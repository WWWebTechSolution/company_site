import os
from dotenv import load_dotenv

# Загружаем переменные окружения
load_dotenv()

# Настройки Telegram бота
TELEGRAM_BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN', '8460993183:AAECtoXRbYKJ9v8GFE4ZQwj2EGgOfbjik5Q')
TELEGRAM_BOT_USERNAME = os.getenv('TELEGRAM_BOT_USERNAME', 'Test_Drive123_bot')

# URL для отправки сообщений через Telegram Bot API
TELEGRAM_API_URL = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}"

# ID чата для отправки уведомлений (будет получен при первом сообщении от бота)
TELEGRAM_CHAT_ID = os.getenv('TELEGRAM_CHAT_ID', None)







