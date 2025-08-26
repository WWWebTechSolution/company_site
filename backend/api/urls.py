"""
URL configuration for API app.
"""
from django.urls import path
from . import views

urlpatterns = [
    # Health check
    path('health/', views.health_check, name='health_check'),
    
    # Projects
    path('projects/', views.projects_list, name='projects_list'),
    path('projects/<int:pk>/', views.project_detail, name='project_detail'),
    
    # Services
    path('services/', views.services_list, name='services_list'),
    path('services/<int:pk>/', views.service_detail, name='service_detail'),
    
    # Cases
    path('cases/', views.cases_list, name='cases_list'),
    path('cases/<int:pk>/', views.case_detail, name='case_detail'),
    
    # Contacts
    path('contacts/', views.contacts_list, name='contacts_list'),
    path('contacts/<int:pk>/', views.contact_detail, name='contact_detail'),
    
    # Auth
    path('auth/', views.auth_endpoints, name='auth_endpoints'),
    path('auth/login/', views.auth_login, name='auth_login'),
    path('auth/register/', views.auth_register, name='auth_register'),
    
    # AI
    path('ai/', views.ai_endpoints, name='ai_endpoints'),
    path('ai/generate/', views.ai_generate, name='ai_generate'),
    
    # Telegram
    path('telegram/bot-info/', views.telegram_bot_info, name='telegram_bot_info'),
    path('telegram/test-message/', views.telegram_test_message, name='telegram_test_message'),
]




