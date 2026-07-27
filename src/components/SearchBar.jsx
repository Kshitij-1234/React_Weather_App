// SearchBar.jsx
import React, { useState } from 'react'

const POPULAR_CITIES = [
  'Mumbai',
  'Delhi',
  'Bengaluru',
  'Chennai',
  'Hyderabad',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow'
]

function SearchBar({ onSearch, currentCity, loading }) {
  const [city, setCity] = useState('')

  const handleChange = (e) => {
    setCity(e.target.value)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim() && onSearch && !loading) {
      onSearch(city.trim())
      setCity('')
    }
  }

  return (
    <section className="search-section">
      <form onSubmit={handleSearch} className="search-form">
        <div className="input-group">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={handleChange}
            disabled={loading}
          />
          <button type="submit" className="search-button" disabled={loading || !city.trim()}>
            {loading ? 'Fetching' : 'Search'}
          </button>
        </div>
      </form>

      <div className="chips-group">
        <span className="chips-label">Popular</span>
        <div className="chips-list">
          {POPULAR_CITIES.map((cityName) => {
            const isSelected = currentCity && currentCity.toLowerCase() === cityName.toLowerCase()
            return (
              <button
                key={cityName}
                type="button"
                className={`chip ${isSelected ? 'selected' : ''}`}
                disabled={isSelected || loading}
                onClick={() => !loading && onSearch(cityName)}
              >
                {cityName}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SearchBar