// WeatherCard.jsx
import React, { useState, useEffect } from 'react'
import getWeatherData from '../MainService/weather'

function WeatherIcon({ condition }) {
  const cond = condition ? condition.toLowerCase() : ''

  if (cond.includes('clear')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    )
  }

  if (cond.includes('rain') || cond.includes('drizzle')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <line x1="16" y1="13" x2="16" y2="21" />
        <line x1="8" y1="13" x2="8" y2="21" />
        <line x1="12" y1="15" x2="12" y2="23" />
        <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
      </svg>
    )
  }

  if (cond.includes('thunder')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9" />
        <polyline points="13 11 9 17 15 17 11 23" />
      </svg>
    )
  }

  if (cond.includes('snow')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="20" y1="7" x2="4" y2="17" />
        <line x1="20" y1="17" x2="4" y2="7" />
      </svg>
    )
  }

  if (cond.includes('mist') || cond.includes('haze') || cond.includes('fog')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="8" x2="19" y2="8" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5" y1="16" x2="19" y2="16" />
        <line x1="7" y1="20" x2="17" y2="20" />
      </svg>
    )
  }

  // Default: Cloud
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}

function WeatherCard({ city = 'Mumbai', onLoadingChange }) {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let isMounted = true

    const handleFetch = async () => {
      if (!city) return
      setLoading(true)
      if (onLoadingChange) onLoadingChange(true)
      setError(null)

      const data = await getWeatherData(city)

      if (isMounted) {
        if (data && (data.cod === 200 || data.cod === '200')) {
          setWeather(data)
          setError(null)
        } else {
          setError(data?.message || `City "${city}" not found.`)
        }
        setLoading(false)
        if (onLoadingChange) onLoadingChange(false)
      }
    }

    handleFetch()

    return () => {
      isMounted = false
    }
  }, [city])

  if (loading) {
    return (
      <div className="weather-card loading-card">
        <div className="spinner"></div>
        <p className="loading-text">Loading weather for {city}...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="weather-card error-card">
        <div className="error-body">
          <h3>City Not Found</h3>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!weather) return null

  const mainCondition = weather.weather?.[0]?.main || ''

  return (
    <div className="weather-card" key={weather.name}>
      <div className="card-main-header">
        <div className="location-info">
          <h2 className="city-name">{weather.name}</h2>
          <span className="country-code">{weather.sys?.country || 'IN'}</span>
        </div>
        <div className="condition-icon">
          <WeatherIcon condition={mainCondition} />
        </div>
      </div>

      <div className="temperature-section">
        <div className="main-temp">{Math.round(weather.main.temp)}°</div>
        <div className="condition-details">
          <span className="condition-main">{weather.weather[0].main}</span>
          <span className="condition-sub">{weather.weather[0].description}</span>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-item">
          <span className="metric-label">Humidity</span>
          <span className="metric-val">{weather.main.humidity}%</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Wind</span>
          <span className="metric-val">{weather.wind.speed} m/s</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Pressure</span>
          <span className="metric-val">{weather.main.pressure} hPa</span>
        </div>
        <div className="metric-item">
          <span className="metric-label">Feels Like</span>
          <span className="metric-val">{Math.round(weather.main.feels_like)}°</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard






