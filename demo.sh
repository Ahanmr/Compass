#!/bin/bash

# Restaurant Finder Dashboard - Demo Mode Script
# This script sets up and runs the demo version of the application

echo "========================================="
echo "🎭 Restaurant Finder Dashboard - DEMO"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required!"
    echo "Current version: $(node -v)"
    echo "Please upgrade from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed"
    echo ""
fi

# Set demo mode environment variable
export NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=DEMO_MODE

echo "========================================="
echo "🎭 DEMO MODE ACTIVE"
echo "========================================="
echo ""
echo "Features available in demo mode:"
echo "  ✓ 6 restaurants in San Francisco"
echo "  ✓ Realistic reviews and ratings"
echo "  ✓ AI-powered dish analysis"
echo "  ✓ Full UI functionality"
echo ""
echo "To use real Google Places data:"
echo "  1. Get an API key from console.cloud.google.com"
echo "  2. Add it to .env.local"
echo "  3. Run 'npm run dev' instead"
echo ""
echo "========================================="
echo ""
echo "🚀 Starting development server..."
echo "   Open http://localhost:3000 in your browser"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the development server
npm run dev
