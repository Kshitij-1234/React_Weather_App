// Forecast.jsx
import React from 'react'

function Forecast() {
  // Static array of forecast objects
  const forecastData = [
    { id: 1, name: 'Monday', emoji: '☁', temp: '30°C' },
    { id: 2, name: 'Tuesday', emoji: '🌧', temp: '28°C' },
    { id: 3, name: 'Wednesday', emoji: '☀', temp: '33°C' },
    { id: 4, name: 'Thursday', emoji: '☁', temp: '31°C' },
    { id: 5, name: 'Friday', emoji: '🌧', temp: '29°C' }
  ]

  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecastData.map((day) => (
          <div key={day.id} className="forecast-card card">
            <span className="forecast-day">{day.name}</span>
            <span className="forecast-emoji">{day.emoji}</span>
            <span className="forecast-temp">{day.temp}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast
