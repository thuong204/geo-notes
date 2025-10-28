# Google Maps API Key Setup Guide

## Quick Steps to Get Your API Key:

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/google/maps-apis

### 2. Create or Select a Project
- If you don't have a project, click "Create Project"
- Give it a name like "Geo-Notes App"

### 3. Enable the Maps JavaScript API
- In the left sidebar, go to "APIs & Services" > "Library"
- Search for "Maps JavaScript API"
- Click on it and press "Enable"

### 4. Create Credentials
- Go to "APIs & Services" > "Credentials"
- Click "Create Credentials" > "API Key"
- Copy the generated API key

### 5. (Optional) Restrict the API Key
For security, you can restrict the key:
- Click on your API key to edit it
- Under "Application restrictions", choose "HTTP referrers"
- Add your domain (e.g., `localhost:5173/*` for development)

### 6. Add the Key to Your App
Edit the `.env` file in your project:
```bash
# Replace YOUR_API_KEY_HERE with your actual API key
VITE_GOOGLE_MAPS_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 7. Restart the Development Server
```bash
# Stop the current server (Ctrl+C) and restart
npm run dev
```

## Testing Without API Key

You can still test the app without the API key:
- ✅ Create location-based notes
- ✅ View notes in List mode
- ✅ Filter notes by radius
- ✅ Navigate to notes in maps apps
- ❌ Interactive map view (shows setup instructions)

## Troubleshooting

### "This page can't load Google Maps correctly"
- Check that your API key is correct
- Ensure Maps JavaScript API is enabled
- Verify billing is set up (Google requires a payment method)

### "RefererNotAllowedMapError"
- Add your domain to API key restrictions
- For development, add `localhost:5173/*`

### Still having issues?
- Check the browser console for specific error messages
- Verify the API key in `.env` file
- Make sure you restarted the development server after adding the key
