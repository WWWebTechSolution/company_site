#!/usr/bin/env python
"""
Django development server runner.
"""
import os
import sys
import django
from django.core.management import execute_from_command_line

def main():
    """Run Django development server."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'devcore.settings')
    
    try:
        django.setup()
        print("🚀 Starting Django development server...")
        print("📍 Server will be available at: http://localhost:5000")
        print("🔗 API endpoints: http://localhost:5000/api/")
        print("📊 Health check: http://localhost:5000/api/health/")
        print("⏹️  Press Ctrl+C to stop the server")
        print("-" * 50)
        
        # Run the development server
        execute_from_command_line(['manage.py', 'runserver', '0.0.0.0:5000'])
        
    except KeyboardInterrupt:
        print("\n⏹️  Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()











