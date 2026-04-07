import React from 'react'
import HoroscopeForm from './components/HoroscopeForm'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Astrology App</h1>
        <p>Discover your daily horoscope based on your birth details</p>
      </header>
      <main>
        <HoroscopeForm />
      </main>
    </div>
  )
}

export default App
