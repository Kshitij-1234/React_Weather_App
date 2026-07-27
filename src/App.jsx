import React, { useState } from 'react'
import './App.css'
import Navbar from './components/NavBar'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Footer from './components/Footer'

function App() {
  const [currentCity, setCurrentCity] = useState('Mumbai')
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="app-container">
      <Navbar />

      <main className="app-main">
        <SearchBar
          currentCity={currentCity}
          loading={isLoading}
          onSearch={(city) => setCurrentCity(city)}
        />
        <WeatherCard
          city={currentCity}
          onLoadingChange={(loading) => setIsLoading(loading)}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App



