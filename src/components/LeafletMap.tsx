import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Note } from '../types/Note'
import { Location } from '../types/Note'

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface LeafletMapProps {
  notes: Note[]
  currentLocation: Location | null
}

export const LeafletMap: React.FC<LeafletMapProps> = ({ notes, currentLocation }) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])

  useEffect(() => {
    const initMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return

      // Initialize map
      const map = L.map(mapRef.current).setView(
        currentLocation || [10.7769, 106.7009], // Ho Chi Minh City default
        15
      )

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      mapInstanceRef.current = map

      // Add current location marker
      if (currentLocation) {
        const currentLocationIcon = L.divIcon({
          className: 'current-location-marker',
          html: `
            <div style="
              width: 24px;
              height: 24px;
              background: #4285F4;
              border: 3px solid white;
              border-radius: 50%;
              box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <div style="
                width: 8px;
                height: 8px;
                background: white;
                border-radius: 50%;
              "></div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        })

        L.marker([currentLocation.lat, currentLocation.lng], {
          icon: currentLocationIcon
        })
        .addTo(map)
        .bindPopup('<b>📍 Vị trí của bạn</b>')
      }

      // Add note markers
      addNoteMarkers(map, notes)
    }

    initMap()

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [currentLocation])

  useEffect(() => {
    if (mapInstanceRef.current) {
      // Clear existing markers
      markersRef.current.forEach(marker => mapInstanceRef.current?.removeLayer(marker))
      markersRef.current = []
      
      // Add new markers
      addNoteMarkers(mapInstanceRef.current, notes)
    }
  }, [notes])

  const addNoteMarkers = (map: L.Map, notes: Note[]) => {
    notes.forEach(note => {
      const noteIcon = L.divIcon({
        className: 'note-marker',
        html: `
          <div style="
            width: 24px;
            height: 24px;
            background: #FF6B6B;
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          ">
            <div style="
              width: 6px;
              height: 6px;
              background: white;
              border-radius: 50%;
            "></div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })

      const marker = L.marker([note.lat, note.lng], {
        icon: noteIcon
      })
      .addTo(map)
      .bindPopup(`
        <div style="padding: 8px; min-width: 200px;">
          <h4 style="margin: 0 0 8px 0; color: #333; font-size: 16px;">${note.title}</h4>
          <p style="margin: 0 0 8px 0; color: #666; font-size: 14px; line-height: 1.4;">${note.content}</p>
          <p style="margin: 0; color: #999; font-size: 12px;">
            📅 ${new Date(note.timestamp).toLocaleString('vi-VN')}
          </p>
        </div>
      `)

      markersRef.current.push(marker)
    })
  }

  return (
    <div className="leaflet-map-container">
      <div ref={mapRef} className="leaflet-map" />
    </div>
  )
}
