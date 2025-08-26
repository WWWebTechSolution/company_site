"""
API views for DevCore backend.
"""
import json
from datetime import datetime
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

# Mock data
MOCK_PROJECTS = [
    {
        "id": 1,
        "title": "E-commerce Platform",
        "description": "Современная платформа электронной коммерции с интеграцией платежных систем",
        "category": "Web Development",
        "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
        "image": "/api/projects/1/image",
        "status": "completed",
        "client": "TechStore Inc.",
        "budget": "$15,000",
        "duration": "3 months",
        "created_at": "2024-01-15T10:00:00Z"
    },
    {
        "id": 2,
        "title": "AI Chatbot Assistant",
        "description": "Интеллектуальный чат-бот для автоматизации поддержки клиентов",
        "category": "AI Development",
        "technologies": ["Python", "TensorFlow", "OpenAI API", "FastAPI"],
        "image": "/api/projects/2/image",
        "status": "in_progress",
        "client": "SupportCorp",
        "budget": "$25,000",
        "duration": "4 months",
        "created_at": "2024-02-01T14:30:00Z"
    },
    {
        "id": 3,
        "title": "Mobile Banking App",
        "description": "Мобильное приложение для банковских операций с биометрической аутентификацией",
        "category": "Mobile Development",
        "technologies": ["React Native", "Node.js", "PostgreSQL", "AWS"],
        "image": "/api/projects/3/image",
        "status": "completed",
        "client": "BankMobile",
        "budget": "$35,000",
        "duration": "6 months",
        "created_at": "2023-11-10T09:15:00Z"
    }
]

MOCK_SERVICES = [
    {
        "id": 1,
        "name": "Frontend Development",
        "description": "Создание современных пользовательских интерфейсов с использованием React, Vue.js и других современных технологий",
        "price_range": "$1,000 - $5,000",
        "duration": "2-8 weeks",
        "features": [
            "Responsive design",
            "Modern UI/UX",
            "Performance optimization",
            "Cross-browser compatibility"
        ],
        "technologies": ["React", "Vue.js", "TypeScript", "Tailwind CSS"],
        "category": "Web Development"
    },
    {
        "id": 2,
        "name": "Backend Development",
        "description": "Разработка серверной части приложений с использованием Node.js, Python Django и других технологий",
        "price_range": "$1,500 - $8,000",
        "duration": "3-12 weeks",
        "features": [
            "RESTful APIs",
            "Database design",
            "Authentication & Authorization",
            "Performance optimization"
        ],
        "technologies": ["Node.js", "Python", "Django", "PostgreSQL"],
        "category": "Backend Development"
    },
    {
        "id": 3,
        "name": "Full Stack Development",
        "description": "Комплексная разработка веб-приложений от дизайна до развертывания",
        "price_range": "$2,500 - $15,000",
        "duration": "4-16 weeks",
        "features": [
            "Complete solution",
            "Database design",
            "Deployment & DevOps",
            "Maintenance support"
        ],
        "technologies": ["React", "Node.js", "Python", "Docker"],
        "category": "Full Stack"
    },
    {
        "id": 4,
        "name": "AI & Machine Learning",
        "description": "Разработка интеллектуальных решений с использованием машинного обучения и искусственного интеллекта",
        "price_range": "$5,000 - $25,000",
        "duration": "8-24 weeks",
        "features": [
            "Data analysis",
            "Model training",
            "API integration",
            "Performance monitoring"
        ],
        "technologies": ["Python", "TensorFlow", "PyTorch", "OpenAI API"],
        "category": "AI Development"
    }
]

MOCK_CASES = [
    {
        "id": 1,
        "title": "E-commerce Platform for TechStore",
        "description": "Разработка полнофункциональной платформы электронной коммерции с интеграцией платежных систем и системой управления контентом",
        "challenge": "Создать масштабируемую платформу для продажи электроники с поддержкой множественных поставщиков",
        "solution": "Разработали современное веб-приложение на React с Node.js backend, интегрировали Stripe для платежей и создали админ-панель",
        "results": [
            "Увеличение продаж на 300%",
            "Сокращение времени обработки заказов на 50%",
            "Улучшение пользовательского опыта"
        ],
        "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
        "duration": "3 months",
        "budget": "$15,000",
        "image": "/api/cases/1/image",
        "category": "E-commerce"
    },
    {
        "id": 2,
        "title": "AI Customer Support Bot",
        "description": "Создание интеллектуального чат-бота для автоматизации поддержки клиентов с интеграцией в существующую CRM систему",
        "challenge": "Автоматизировать 70% обращений в службу поддержки, сохранив качество обслуживания",
        "solution": "Разработали AI-бот на базе OpenAI GPT с интеграцией в существующую систему поддержки",
        "results": [
            "Автоматизация 75% обращений",
            "Сокращение времени ответа с 2 часов до 30 секунд",
            "Повышение удовлетворенности клиентов на 40%"
        ],
        "technologies": ["Python", "OpenAI API", "FastAPI", "PostgreSQL"],
        "duration": "4 months",
        "budget": "$25,000",
        "image": "/api/cases/2/image",
        "category": "AI Development"
    },
    {
        "id": 3,
        "title": "Mobile Banking Application",
        "description": "Разработка мобильного приложения для банковских операций с биометрической аутентификацией и push-уведомлениями",
        "challenge": "Создать безопасное и удобное мобильное приложение для банковских операций",
        "solution": "Разработали React Native приложение с биометрической аутентификацией и интеграцией с банковскими API",
        "results": [
            "100,000+ активных пользователей",
            "99.9% uptime",
            "Высокие оценки безопасности"
        ],
        "technologies": ["React Native", "Node.js", "PostgreSQL", "AWS"],
        "duration": "6 months",
        "budget": "$35,000",
        "image": "/api/cases/3/image",
        "category": "FinTech"
    }
]

# Health check endpoint
@api_view(['GET'])
def health_check(request):
    """Health check endpoint."""
    return Response({
        'status': 'OK',
        'timestamp': datetime.now().isoformat(),
        'database': 'Mock Data (No Database)',
        'version': '1.0.0'
    })

# Projects endpoints
@api_view(['GET'])
def projects_list(request):
    """Get list of projects."""
    return Response({
        'success': True,
        'data': MOCK_PROJECTS,
        'count': len(MOCK_PROJECTS)
    })

@api_view(['GET'])
def project_detail(request, pk):
    """Get specific project by ID."""
    project = next((p for p in MOCK_PROJECTS if p['id'] == pk), None)
    if project:
        return Response({
            'success': True,
            'data': project
        })
    return Response({
        'success': False,
        'error': 'Project not found'
    }, status=status.HTTP_404_NOT_FOUND)

# Services endpoints
@api_view(['GET'])
def services_list(request):
    """Get list of services."""
    return Response({
        'success': True,
        'data': MOCK_SERVICES,
        'count': len(MOCK_SERVICES)
    })

@api_view(['GET'])
def service_detail(request, pk):
    """Get specific service by ID."""
    service = next((s for s in MOCK_SERVICES if s['id'] == pk), None)
    if service:
        return Response({
            'success': True,
            'data': service
        })
    return Response({
        'success': False,
        'error': 'Service not found'
    }, status=status.HTTP_404_NOT_FOUND)

# Cases endpoints
@api_view(['GET'])
def cases_list(request):
    """Get list of cases."""
    return Response({
        'success': True,
        'data': MOCK_CASES,
        'count': len(MOCK_CASES)
    })

@api_view(['GET'])
def case_detail(request, pk):
    """Get specific case by ID."""
    case = next((c for c in MOCK_CASES if c['id'] == pk), None)
    if case:
        return Response({
            'success': True,
            'data': case
        })
    return Response({
        'success': False,
        'error': 'Case not found'
    }, status=status.HTTP_404_NOT_FOUND)

# Contacts endpoints
@api_view(['GET', 'POST'])
@csrf_exempt
def contacts_list(request):
    """Handle contact form submissions."""
    if request.method == 'GET':
        return Response({
            'success': True,
            'message': 'Contact endpoint ready'
        })
    
    elif request.method == 'POST':
        try:
            # Получаем данные формы
            contact_data = request.data
            
            # Импортируем функции для работы с Telegram
            from telegram_utils import send_telegram_message, format_contact_form_message
            
            # Форматируем сообщение для Telegram
            telegram_message = format_contact_form_message(contact_data)
            
            # Отправляем сообщение в Telegram
            telegram_result = send_telegram_message(telegram_message)
            
            # Формируем ответ
            response_data = {
                'success': True,
                'message': 'Contact form submitted successfully',
                'data': contact_data,
                'timestamp': datetime.now().isoformat(),
                'telegram_sent': telegram_result['success']
            }
            
            # Добавляем информацию о Telegram отправке
            if telegram_result['success']:
                response_data['telegram_message'] = 'Сообщение успешно отправлено в Telegram'
            else:
                response_data['telegram_error'] = telegram_result['error']
                response_data['telegram_message'] = 'Ошибка отправки в Telegram, но заявка сохранена'
            
            return Response(response_data, status=status.HTTP_200_OK)
            
        except Exception as e:
            return Response({
                'success': False,
                'error': f'Error processing contact form: {str(e)}',
                'timestamp': datetime.now().isoformat()
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def contact_detail(request, pk):
    """Get specific contact by ID (mock)."""
    return Response({
        'success': True,
        'data': {
            'id': pk,
            'name': 'Mock Contact',
            'email': 'contact@example.com',
            'message': 'This is a mock contact'
        }
    })

# Auth endpoints
@api_view(['GET'])
def auth_endpoints(request):
    """Auth endpoints info."""
    return Response({
        'success': True,
        'message': 'Auth endpoints ready',
        'available_endpoints': [
            '/api/auth/login/',
            '/api/auth/register/'
        ]
    })

@api_view(['POST'])
@csrf_exempt
def auth_login(request):
    """Mock login endpoint."""
    return Response({
        'success': True,
        'message': 'Login endpoint (mock)',
        'data': {
            'token': 'mock-jwt-token',
            'user': {
                'id': 1,
                'username': 'admin',
                'email': 'admin@devcore.com'
            }
        }
    })

@api_view(['POST'])
@csrf_exempt
def auth_register(request):
    """Mock register endpoint."""
    return Response({
        'success': True,
        'message': 'Registration endpoint (mock)',
        'data': {
            'user_id': 1,
            'message': 'User registered successfully'
        }
    })

# AI endpoints
@api_view(['GET'])
def ai_endpoints(request):
    """AI endpoints info."""
    return Response({
        'success': True,
        'message': 'AI endpoints ready',
        'available_endpoints': [
            '/api/ai/generate/'
        ]
    })

@api_view(['POST'])
@csrf_exempt
def ai_generate(request):
    """Mock AI generation endpoint."""
    return Response({
        'success': True,
        'message': 'AI generation endpoint (mock)',
        'data': {
            'generated_content': 'This is mock AI generated content',
            'model': 'mock-ai-model',
            'timestamp': datetime.now().isoformat()
        }
    })

# Telegram endpoints
@api_view(['GET'])
def telegram_bot_info(request):
    """Get Telegram bot information."""
    try:
        from telegram_utils import get_bot_info
        result = get_bot_info()
        
        if result['success']:
            return Response({
                'success': True,
                'message': 'Telegram bot information retrieved successfully',
                'data': result['bot_info']
            })
        else:
            return Response({
                'success': False,
                'error': result['error']
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            
    except Exception as e:
        return Response({
            'success': False,
            'error': f'Error getting bot info: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
@csrf_exempt
def telegram_test_message(request):
    """Send test message to Telegram bot."""
    try:
        from telegram_utils import send_telegram_message
        
        test_message = """
<b>🧪 ТЕСТОВОЕ СООБЩЕНИЕ</b>

Это тестовое сообщение для проверки работы интеграции с Telegram ботом.

<b>Время отправки:</b> {timestamp}

Если вы видите это сообщение, значит интеграция работает корректно! 🎉
        """.format(timestamp=datetime.now().strftime("%d.%m.%Y %H:%M:%S"))
        
        result = send_telegram_message(test_message)
        
        if result['success']:
            return Response({
                'success': True,
                'message': 'Test message sent successfully to Telegram',
                'data': result
            })
        else:
            return Response({
                'success': False,
                'error': result['error']
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            
    except Exception as e:
        return Response({
            'success': False,
            'error': f'Error sending test message: {str(e)}'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)




