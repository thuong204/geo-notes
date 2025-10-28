#!/bin/bash

# Geo-Notes Android Setup Script

echo "🚀 Geo-Notes Android Setup"
echo "=========================="

# Check if Android Studio is installed
if command -v android-studio &> /dev/null; then
    echo "✅ Android Studio found in PATH"
elif [ -f "/opt/android-studio/bin/studio.sh" ]; then
    echo "✅ Android Studio found at /opt/android-studio/bin/studio.sh"
    export CAPACITOR_ANDROID_STUDIO_PATH="/opt/android-studio/bin/studio.sh"
elif [ -f "/usr/local/android-studio/bin/studio.sh" ]; then
    echo "✅ Android Studio found at /usr/local/android-studio/bin/studio.sh"
    export CAPACITOR_ANDROID_STUDIO_PATH="/usr/local/android-studio/bin/studio.sh"
else
    echo "❌ Android Studio not found"
    echo ""
    echo "Please install Android Studio first:"
    echo "1. Download from: https://developer.android.com/studio"
    echo "2. Extract to /opt/android-studio"
    echo "3. Run this script again"
    echo ""
    echo "Or follow the detailed guide in ANDROID_SETUP.md"
    exit 1
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found"
    echo "Creating .env from template..."
    cp env.example .env
    echo "Please edit .env and add your Google Maps API key"
    echo ""
fi

# Check if Google Maps API key is set
if grep -q "your_api_key_here" .env 2>/dev/null; then
    echo "⚠️  Google Maps API key not configured"
    echo "Please edit .env file and add your API key"
    echo ""
fi

# Build the project
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful"
else
    echo "❌ Build failed"
    exit 1
fi

# Sync with Capacitor
echo "🔄 Syncing with Capacitor..."
npm run cap:sync

if [ $? -eq 0 ]; then
    echo "✅ Sync successful"
else
    echo "❌ Sync failed"
    exit 1
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your Google Maps API key to .env file"
echo "2. Run: npm run cap:open:android"
echo "3. Or test in browser: npm run dev"
echo ""
echo "For detailed setup instructions, see ANDROID_SETUP.md"
