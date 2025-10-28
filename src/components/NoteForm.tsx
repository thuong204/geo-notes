import React, { useState } from 'react'
import { Geolocation } from '@capacitor/geolocation'
import { Capacitor } from '@capacitor/core'
import { Note } from '../types/Note'
import { Location } from '../types/Note'

interface NoteFormProps {
  onAddNote: (note: Omit<Note, 'id' | 'timestamp'>) => void
  currentLocation: Location | null
  onGetLocation: () => void
}

export const NoteForm: React.FC<NoteFormProps> = ({ 
  onAddNote, 
  currentLocation, 
  onGetLocation 
}) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    if (!currentLocation) {
      alert('Location not available. Please try again.')
      return
    }

    setIsLoading(true)
    
    try {
      onAddNote({
        title: title.trim(),
        content: content.trim(),
        lat: currentLocation.lat,
        lng: currentLocation.lng
      })
      
      setTitle('')
      setContent('')
      alert('Note saved successfully!')
    } catch (error) {
      console.error('Error saving note:', error)
      alert('Error saving note')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGetLocation = async () => {
    setIsLoading(true)
    try {
      let position: any
      
      if (Capacitor.isNativePlatform()) {
        // Use Capacitor Geolocation for mobile
        console.log('Using Capacitor Geolocation (Mobile)')
        
        // Request permission first
        const permissions = await Geolocation.requestPermissions()
        if (permissions.location !== 'granted') {
          alert('Cần cấp quyền truy cập vị trí để sử dụng tính năng này')
          return
        }

        // Get current position with better options
        position = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        })
      } else {
        // Use Web Geolocation API for browser
        console.log('Using Web Geolocation API (Browser)')
        
        position = await new Promise((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Trình duyệt không hỗ trợ định vị GPS'))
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

      console.log('GPS Position:', position.coords)
      
      // Check accuracy
      const accuracy = position.coords.accuracy
      let accuracyMessage = ''
      if (accuracy > 100) {
        accuracyMessage = `\n⚠️ Độ chính xác: ${Math.round(accuracy)}m (có thể không chính xác)`
      } else {
        accuracyMessage = `\n✅ Độ chính xác: ${Math.round(accuracy)}m`
      }
      
      // Validate coordinates
      if (position.coords.latitude && position.coords.longitude) {
        await onGetLocation()
        alert(`✅ Đã lấy vị trí thành công!\nLat: ${position.coords.latitude.toFixed(6)}\nLng: ${position.coords.longitude.toFixed(6)}${accuracyMessage}`)
      } else {
        throw new Error('Invalid coordinates received')
      }
    } catch (error: any) {
      console.error('Error getting location:', error)
      
      let errorMessage = 'Không thể lấy vị trí GPS'
      if (error.code === 1) {
        errorMessage = 'Bị từ chối quyền truy cập vị trí'
      } else if (error.code === 2) {
        errorMessage = 'Không thể xác định vị trí'
      } else if (error.code === 3) {
        errorMessage = 'Hết thời gian chờ lấy vị trí'
      } else if (error.message) {
        errorMessage = error.message
      }
      
      alert(`❌ ${errorMessage}\n\nHãy thử:\n- Bật định vị GPS\n- Cho phép truy cập vị trí\n- Kiểm tra kết nối mạng`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="note-form">
      <h3>Create New Note</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="content">Content:</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter note content"
            rows={3}
            required
          />
        </div>

        <div className="location-info">
          {currentLocation ? (
            <div className="location-status success">
              <p>📍 <strong>Vị trí hiện tại:</strong></p>
              <p>Lat: {currentLocation.lat.toFixed(6)}</p>
              <p>Lng: {currentLocation.lng.toFixed(6)}</p>
              <p style={{fontSize: '0.8rem', opacity: 0.8}}>✅ Sẵn sàng tạo ghi chú</p>
              <p style={{fontSize: '0.7rem', opacity: 0.6}}>
                💡 Nếu vị trí không đúng, hãy thử:<br/>
                - Ra ngoài trời<br/>
                - Đợi vài giây<br/>
                - Nhấn "Force Refresh GPS"<br/>
                - Kiểm tra console (F12) để xem chi tiết
              </p>
              <details style={{fontSize: '0.7rem', marginTop: '0.5rem'}}>
                <summary style={{cursor: 'pointer', opacity: 0.7}}>🔍 Debug Info</summary>
                <div style={{marginTop: '0.5rem', opacity: 0.6}}>
                  <p>Platform: {Capacitor.isNativePlatform() ? 'Mobile' : 'Browser'}</p>
                  <p>User Agent: {navigator.userAgent.substring(0, 50)}...</p>
                  <p>HTTPS: {location.protocol === 'https:' ? 'Yes' : 'No'}</p>
                </div>
              </details>
            </div>
          ) : (
            <div className="location-status error">
              <p>⚠️ <strong>Chưa có vị trí</strong></p>
              <p style={{fontSize: '0.8rem'}}>Nhấn "Get Location" để lấy vị trí GPS</p>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={handleGetLocation}
            disabled={isLoading}
            className="location-btn"
          >
            {isLoading ? 'Getting Location...' : '📍 Get Location'}
          </button>
          
          <button 
            type="button" 
            onClick={() => {
              if (confirm('Xóa cache GPS và lấy vị trí mới?')) {
                handleGetLocation()
              }
            }}
            disabled={isLoading}
            className="refresh-btn"
            style={{background: '#ff6b6b', color: 'white'}}
          >
            🔄 Force Refresh GPS
          </button>
          
          <button 
            type="submit" 
            disabled={isLoading || !currentLocation}
            className="submit-btn"
          >
            {isLoading ? 'Saving...' : '💾 Check-in & Save'}
          </button>
        </div>
      </form>
    </div>
  )
}
