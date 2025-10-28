import React from 'react'
import { Note } from '../types/Note'
import { Location } from '../types/Note'

interface NotesListProps {
  notes: Note[]
  onDeleteNote: (id: string) => void
  currentLocation: Location | null
}

export const NotesList: React.FC<NotesListProps> = ({ 
  notes, 
  onDeleteNote, 
  currentLocation 
}) => {
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    if (!currentLocation) return 0
    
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

  const openInMaps = (lat: number, lng: number) => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
    const isAndroid = /Android/.test(navigator.userAgent)
    
    if (isIOS) {
      window.open(`maps://maps.google.com/maps?daddr=${lat},${lng}&amp;ll=`)
    } else if (isAndroid) {
      window.open(`geo:${lat},${lng}?q=${lat},${lng}`)
    } else {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`)
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="notes-list">
      <h3>Your Notes ({notes.length})</h3>
      
      {notes.length === 0 ? (
        <p className="no-notes">No notes found. Create your first note!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => {
            const distance = currentLocation 
              ? calculateDistance(currentLocation.lat, currentLocation.lng, note.lat, note.lng)
              : 0

            return (
              <div key={note.id} className="note-card">
                <div className="note-header">
                  <h4>{note.title}</h4>
                  <button 
                    onClick={() => onDeleteNote(note.id)}
                    className="delete-btn"
                    title="Delete note"
                  >
                    🗑️
                  </button>
                </div>
                
                <p className="note-content">{note.content}</p>
                
                <div className="note-meta">
                  <p className="note-date">📅 {formatDate(note.timestamp)}</p>
                  <p className="note-location">
                    📍 {note.lat.toFixed(6)}, {note.lng.toFixed(6)}
                  </p>
                  {currentLocation && (
                    <p className="note-distance">
                      📏 {Math.round(distance)}m away
                    </p>
                  )}
                </div>
                
                <div className="note-actions">
                  <button 
                    onClick={() => openInMaps(note.lat, note.lng)}
                    className="navigate-btn"
                  >
                    🧭 Navigate
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
