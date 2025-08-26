import requests
import json
from datetime import datetime
from telegram_config import TELEGRAM_API_URL, TELEGRAM_CHAT_ID

def send_telegram_message(message_text, chat_id=None):
    """
    Отправляет сообщение в Telegram бот
    
    Args:
        message_text (str): Текст сообщения
        chat_id (str, optional): ID чата. Если не указан, используется из конфигурации
    
    Returns:
        dict: Результат отправки сообщения
    """
    if not chat_id:
        chat_id = TELEGRAM_CHAT_ID
    
    if not chat_id:
        return {
            'success': False,
            'error': 'Chat ID не настроен. Отправьте сообщение боту @Test_Drive123_bot для получения ID чата.'
        }
    
    try:
        url = f"{TELEGRAM_API_URL}/sendMessage"
        data = {
            'chat_id': chat_id,
            'text': message_text,
            'parse_mode': 'HTML'
        }
        
        response = requests.post(url, data=data, timeout=10)
        response.raise_for_status()
        
        return {
            'success': True,
            'message': 'Сообщение успешно отправлено в Telegram',
            'response': response.json()
        }
        
    except requests.exceptions.RequestException as e:
        return {
            'success': False,
            'error': f'Ошибка отправки в Telegram: {str(e)}'
        }
    except Exception as e:
        return {
            'success': False,
            'error': f'Неожиданная ошибка: {str(e)}'
        }

def format_contact_form_message(form_data):
    """
    Форматирует данные формы контактов для отправки в Telegram
    
    Args:
        form_data (dict): Данные формы
        
    Returns:
        str: Отформатированное сообщение
    """
    timestamp = datetime.now().strftime("%d.%m.%Y %H:%M:%S")
    
    # Маппинг типов проектов
    project_types = {
        'ai': 'AI решения',
        'mobile': 'Мобильное приложение',
        'web': 'Веб-приложение',
        'consulting': 'IT консалтинг',
        'other': 'Другое'
    }
    
    # Маппинг бюджетов
    budgets = {
        'small': 'До 500 000 ₽',
        'medium': '500 000 - 2 000 000 ₽',
        'large': '2 000 000 - 5 000 000 ₽',
        'enterprise': 'Свыше 5 000 000 ₽'
    }
    
    project_type = project_types.get(form_data.get('projectType', ''), form_data.get('projectType', 'Не указано'))
    budget = budgets.get(form_data.get('budget', ''), form_data.get('budget', 'Не указано'))
    
    message = f"""
<b>📝 НОВАЯ ЗАЯВКА С САЙТА</b>

<b>Дата и время:</b> {timestamp}

<b>👤 Имя:</b> {form_data.get('name', 'Не указано')}
<b>📧 Email:</b> {form_data.get('email', 'Не указано')}
<b>📱 Телефон:</b> {form_data.get('phone', 'Не указано')}
<b>🏢 Компания:</b> {form_data.get('company', 'Не указано')}

<b>🎯 Тип проекта:</b> {project_type}
<b>💰 Бюджет:</b> {budget}

<b>📋 Описание проекта:</b>
{form_data.get('description', 'Не указано')}

<b>✅ Согласие с политикой:</b> {'Да' if form_data.get('privacy') else 'Нет'}
"""
    
    return message.strip()

def get_bot_info():
    """
    Получает информацию о боте
    
    Returns:
        dict: Информация о боте
    """
    try:
        url = f"{TELEGRAM_API_URL}/getMe"
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        
        return {
            'success': True,
            'bot_info': response.json()
        }
        
    except requests.exceptions.RequestException as e:
        return {
            'success': False,
            'error': f'Ошибка получения информации о боте: {str(e)}'
        }
