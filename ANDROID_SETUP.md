# Android Studio Installation Guide

## Option 1: Install Android Studio (Recommended)

### For Ubuntu/Debian:
```bash
# Download Android Studio
wget https://redirector.gvt1.com/edgedl/android/studio/ide-zips/2024.1.1.5/android-studio-2024.1.1.5-linux.tar.gz

# Extract to /opt
sudo tar -xzf android-studio-2024.1.1.5-linux.tar.gz -C /opt/

# Create desktop entry
sudo ln -sf /opt/android-studio/bin/studio.sh /usr/local/bin/android-studio

# Set environment variable for Capacitor
echo 'export CAPACITOR_ANDROID_STUDIO_PATH=/opt/android-studio/bin/studio.sh' >> ~/.bashrc
source ~/.bashrc
```

### For Arch Linux:
```bash
# Install from AUR
yay -S android-studio

# Or install manually
wget https://redirector.gvt1.com/edgedl/android/studio/ide-zips/2024.1.1.5/android-studio-2024.1.1.5-linux.tar.gz
sudo tar -xzf android-studio-2024.1.1.5-linux.tar.gz -C /opt/
```

## Option 2: Use Android SDK Only (Lighter)

```bash
# Install Android SDK command line tools
mkdir -p ~/Android/Sdk
cd ~/Android/Sdk
wget https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
unzip commandlinetools-linux-11076708_latest.zip
mkdir -p cmdline-tools/latest
mv cmdline-tools/* cmdline-tools/latest/ 2>/dev/null || true

# Set environment variables
echo 'export ANDROID_HOME=~/Android/Sdk' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin' >> ~/.bashrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.bashrc
source ~/.bashrc

# Install required SDK components
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
```

## After Installation:

1. **Configure Capacitor Android Studio Path:**
   ```bash
   export CAPACITOR_ANDROID_STUDIO_PATH=/opt/android-studio/bin/studio.sh
   # Or wherever you installed Android Studio
   ```

2. **Test the setup:**
   ```bash
   npm run cap:open:android
   ```

## Alternative: Test in Browser First

Since the app works in browsers, you can test all features except native device features:

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Open browser:** http://localhost:5173

3. **Test features:**
   - Location permission (browser will ask)
   - Note creation
   - Map view (needs Google Maps API key)
   - List view with filtering

## Quick Test Without Android Studio

You can still build and test the Android app using command line:

```bash
# Build the web app
npm run build

# Sync with Capacitor
npm run cap:sync

# Build Android APK (if Android SDK is installed)
cd android
./gradlew assembleDebug

# Install on connected device
adb install app/build/outputs/apk/debug/app-debug.apk
```

## Environment Variables Setup

Add these to your `~/.bashrc` or `~/.zshrc`:

```bash
# Android SDK
export ANDROID_HOME=~/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Capacitor Android Studio Path
export CAPACITOR_ANDROID_STUDIO_PATH=/opt/android-studio/bin/studio.sh

# Google Maps API Key (for .env file)
export VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

## Troubleshooting

### If Android Studio still not found:
```bash
# Find Android Studio installation
find /opt /usr/local /home -name "studio.sh" 2>/dev/null

# Set the path manually
export CAPACITOR_ANDROID_STUDIO_PATH=/path/to/android-studio/bin/studio.sh
```

### If SDK not found:
```bash
# Check Android SDK installation
ls -la ~/Android/Sdk/platform-tools/adb

# Install missing components
sdkmanager --list
sdkmanager "platform-tools" "platforms;android-34"
```
