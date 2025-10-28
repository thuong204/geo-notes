# Geo-Notes App

A location-based note-taking app built with Capacitor, React, TypeScript, and Leaflet Maps.

## Features

- 📍 **Location-based Notes**: Create notes with GPS coordinates
- 🗺️ **Interactive Map**: View all notes on Leaflet (OpenStreetMap) - **100% FREE**
- 📱 **Cross-platform**: Works on Android, iOS, and Web
- 🔍 **Radius Filtering**: Filter notes by distance from current location
- 🧭 **Navigation**: Open notes in Google Maps/Apple Maps for directions
- 💾 **Local Storage**: Notes are saved locally on device
- 🆓 **No API Key Required**: Uses free OpenStreetMap tiles

## Prerequisites

- Node.js 18+ 
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

## Setup

1. **Clone and install dependencies:**
   ```bash
   cd geo-notes
   npm install
   ```

2. **Build and sync:**
   ```bash
   npm run build
   npm run cap:sync
   ```

**That's it!** No API keys or configuration needed - Leaflet uses free OpenStreetMap tiles.

## Development

### Web Development
```bash
npm run dev
```

### Android Development
```bash
npm run cap:open:android
# Or run directly on device/emulator
npm run cap:run:android
```

### iOS Development
```bash
npm run cap:open:ios
# Or run directly on device/simulator
npm run cap:run:ios
```

## Usage

1. **Grant Location Permission**: The app will request location permission on first launch
2. **Create Notes**: 
   - Fill in title and content
   - Tap "Get Location" to get current GPS coordinates
   - Tap "Check-in & Save" to create the note
3. **View Notes**:
   - Switch between Map and List views
   - On Map: See all notes as markers
   - On List: See notes with distance and navigation options
4. **Filter Notes**: Use the radius slider to filter notes by distance
5. **Navigate**: Tap "Navigate" button to open in maps app

## Project Structure

```
src/
├── components/
│   ├── GoogleMap.tsx      # Google Maps integration
│   ├── NoteForm.tsx       # Note creation form
│   └── NotesList.tsx      # Notes list with filtering
├── types/
│   └── Note.ts           # TypeScript interfaces
├── App.tsx               # Main app component
└── main.tsx              # App entry point
```

## Technologies Used

- **Capacitor**: Cross-platform native app framework
- **React**: UI library with TypeScript
- **Vite**: Build tool and dev server
- **Leaflet**: Free interactive maps with OpenStreetMap
- **Geolocation API**: GPS location services
- **Local Storage**: Data persistence

## Permissions

The app requires the following permissions:

### Android
- `ACCESS_FINE_LOCATION`: For precise GPS location
- `ACCESS_COARSE_LOCATION`: For approximate location

### iOS
- `NSLocationWhenInUseUsageDescription`: For location access when app is in use

## Troubleshooting

### Map not loading
- Check internet connection (Leaflet needs to load map tiles)
- Try refreshing the page
- Check browser console for errors

### Location not working
- Check device location services are enabled
- Ensure app has location permissions
- Try refreshing the app

### Build issues
- Run `npm run cap:sync` after making changes
- Clean and rebuild: `npm run build && npm run cap:sync`

## License

MIT License