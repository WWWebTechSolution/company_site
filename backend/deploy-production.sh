#!/bin/bash

echo "🚀 Starting Django production deployment..."

# Check if we're in the backend directory
if [ ! -f "manage.py" ]; then
    echo "❌ Error: manage.py not found. Please run this script from the backend directory."
    exit 1
fi

# Install production dependencies
echo "📦 Installing production dependencies..."
pip install -r requirements-production.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies!"
    exit 1
fi

# Run migrations
echo "🗄️ Running database migrations..."
python manage.py migrate

if [ $? -ne 0 ]; then
    echo "❌ Database migration failed!"
    exit 1
fi

# Collect static files
echo "📁 Collecting static files..."
python manage.py collectstatic --noinput

if [ $? -ne 0 ]; then
    echo "❌ Static files collection failed!"
    exit 1
fi

# Create superuser if needed
echo "👤 Creating superuser (if needed)..."
echo "from django.contrib.auth import get_user_model; User = get_user_model(); User.objects.create_superuser('admin', 'admin@webtechsolution.pro', 'admin123') if not User.objects.filter(username='admin').exists() else None" | python manage.py shell

# Test the application
echo "🧪 Testing the application..."
python manage.py check --deploy

if [ $? -ne 0 ]; else
    echo "⚠️ Deployment check warnings (non-critical)"
fi

echo "✅ Django production deployment completed!"
echo "🌐 Your Django app is ready to run with: gunicorn devcore.wsgi --bind 0.0.0.0:8000"
