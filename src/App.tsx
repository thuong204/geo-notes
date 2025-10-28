import { useState, useEffect } from 'react'
import { Geolocation } from '@capacitor/geolocation'
import { Capacitor } from '@capacitor/core'
import { LeafletMap } from './components/LeafletMap'
import { NoteForm } from './components/NoteForm'
import { NotesList } from './components/NotesList'
import { Note } from './types/Note'
import './App.css'

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [view, setView] = useState<'map' | 'list'>('map')
  const [filterRadius, setFilterRadius] = useState<number>(1000) // meters

  useEffect(() => {
    loadNotes()
    getCurrentLocation()
  }, [])

  const getCurrentLocation = async () => {
    try {
      console.log('Getting current location...')
      
      let position: any
      
      if (Capacitor.isNativePlatform()) {
        // Use Capacitor Geolocation for mobile
        console.log('Using Capacitor Geolocation (Mobile)')
        
        // Request permissions first
        const permissions = await Geolocation.requestPermissions()
        console.log('Permissions:', permissions)
        
        if (permissions.location !== 'granted') {
          console.log('Location permission denied')
          return
        }

        // Get current position with better options
        position = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 300000 // 5 minutes
        })
      } else {
        // Use Web Geolocation API for browser
        console.log('Using Web Geolocation API (Browser)')
        
        position = await new Promise((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by this browser'))
            return
          }

          navigator.geolocation.getCurrentPosition(
            (pos) => resolve(pos),
            (error) => reject(error),
            {
              enableHighAccuracy: true,
              timeout: 20000, // Tăng thời gian chờ
              maximumAge: 0 // Không dùng cache, lấy vị trí mới
            }
          )
        })
      }

      console.log('GPS Position received:', {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: new Date(position.timestamp).toLocaleString('vi-VN')
      })

      // Check accuracy - if accuracy > 100m, show warning
      if (position.coords.accuracy > 100) {
        console.warn(`GPS accuracy is ${position.coords.accuracy}m - may not be precise`)
      }

      // Validate coordinates
      if (position.coords.latitude && position.coords.longitude) {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
        console.log('Location set successfully')
      } else {
        throw new Error('Invalid coordinates received')
      }
    } catch (error: any) {
      console.error('Error getting location:', error)
      
      // Don't show alert here as it will be handled in NoteForm
      if (error.code === 1) {
        console.log('Permission denied')
      } else if (error.code === 2) {
        console.log('Position unavailable')
      } else if (error.code === 3) {
        console.log('Timeout')
      }
    }
  }

  const loadNotes = () => {
    const savedNotes = localStorage.getItem('geo-notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }

  const saveNotes = (newNotes: Note[]) => {
    setNotes(newNotes)
    localStorage.setItem('geo-notes', JSON.stringify(newNotes))
  }

  const addNote = (note: Omit<Note, 'id' | 'timestamp'>) => {
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    }
    saveNotes([...notes, newNote])
  }

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180
    const φ2 = lat2 * Math.PI / 180
    const Δφ = (lat2 - lat1) * Math.PI / 180
    const Δλ = (lng2 - lng1) * Math.PI / 180

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))

    return R * c
  }

  const deleteNote = (id: string) => {
    saveNotes(notes.filter(note => note.id !== id))
  }

  const clearAllNotes = () => {
    if (confirm('Xóa tất cả ghi chú? Hành động này không thể hoàn tác!')) {
      saveNotes([])
    }
  }

  const filteredNotes = notes.filter(note => {
    if (!currentLocation) return true
    
    const distance = calculateDistance(
      currentLocation.lat,
      currentLocation.lng,
      note.lat,
      note.lng
    )
    
    return distance <= filterRadius
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>Geo-Notes</h1>
        <div className="header-controls">
          <div className="view-controls">
            <button 
              className={view === 'map' ? 'active' : ''}
              onClick={() => setView('map')}
            >
              Map
            </button>
            <button 
              className={view === 'list' ? 'active' : ''}
              onClick={() => setView('list')}
            >
              List
            </button>
          </div>
          {notes.length > 0 && (
            <button 
              onClick={clearAllNotes}
              className="clear-all-btn"
              style={{
                background: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              🗑️ Clear All
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        {view === 'map' && (
          <div className="map-container">
            <LeafletMap 
              notes={filteredNotes}
              currentLocation={currentLocation}
            />
          </div>
        )}

        {view === 'list' && (
          <div className="list-container">
            <div className="filter-controls">
              <label>
                Filter radius: {filterRadius}m
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={filterRadius}
                  onChange={(e) => setFilterRadius(Number(e.target.value))}
                />
              </label>
            </div>
            <NotesList 
              notes={filteredNotes}
              onDeleteNote={deleteNote}
              currentLocation={currentLocation}
            />
          </div>
        )}

        <div className="note-form-container">
          <NoteForm 
            onAddNote={addNote}
            currentLocation={currentLocation}
            onGetLocation={getCurrentLocation}
          />
        </div>
      </main>
    </div>
  )
}

export default App
