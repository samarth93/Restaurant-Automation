#!/bin/bash

# Restaurant Management Platform - Setup Script
# This script helps you set up and run both backend and frontend

echo "================================"
echo "Restaurant Management Platform"
echo "Setup Script"
echo "================================"
echo ""

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "Checking prerequisites..."
echo ""

if ! command_exists java; then
    echo "❌ Java is not installed. Please install Java 17+ and try again."
    exit 1
fi

if ! command_exists mvn; then
    echo "❌ Maven is not installed. Please install Maven 3.6+ and try again."
    exit 1
fi

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

echo "✅ Java found: $(java -version 2>&1 | head -n 1)"
echo "✅ Maven found: $(mvn -version 2>&1 | head -n 1)"
echo "✅ Node.js found: $(node --version)"
echo ""

# Setup Backend
echo "================================"
echo "Setting up Backend..."
echo "================================"
echo ""

cd backend

echo "Installing backend dependencies..."
mvn clean install -DskipTests

if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed successfully!"
else
    echo "❌ Backend setup failed. Please check the errors above."
    exit 1
fi

echo ""
echo "⚠️  IMPORTANT: Before starting the backend, make sure to:"
echo "1. Connect to your MongoDB Atlas database"
echo "2. Run the following command to create the admin user:"
echo ""
echo "db.users.insertOne({"
echo "  email: \"admin@restaurant.com\","
echo "  role: \"ADMIN\","
echo "  passwordHash: \"\$2a\$10\$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy\","
echo "  createdAt: new Date()"
echo "});"
echo ""

cd ..

# Setup Frontend
echo "================================"
echo "Setting up Frontend..."
echo "================================"
echo ""

cd frontend

echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully!"
else
    echo "❌ Frontend setup failed. Please check the errors above."
    exit 1
fi

cd ..

echo ""
echo "================================"
echo "Setup Complete!"
echo "================================"
echo ""
echo "To start the application:"
echo ""
echo "1. Start the backend (in one terminal):"
echo "   cd backend"
echo "   mvn spring-boot:run"
echo ""
echo "2. Start the frontend (in another terminal):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "3. Access the application:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8080"
echo ""
echo "4. Login with default admin credentials:"
echo "   Email: admin@restaurant.com"
echo "   Password: admin123"
echo ""
echo "Happy coding! 🚀"
