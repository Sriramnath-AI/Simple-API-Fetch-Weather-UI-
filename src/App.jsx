import { useState, useEffect } from 'react'

// Weather App using Open-Meteo (no API key required)
// All logic and styles live in this single file (per requirements)
function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Weather App'
  }, [])

  const fetchWeather = async (e) => {
    if (e && e.preventDefault) e.preventDefault()
    setError('')
    setWeather(null)

    const q = city.trim()
    if (!q) {
      setError('Please enter a city name.')
      return
    }

    setLoading(true)
    try {
      // 1) Geocode the city name using Open-Meteo's free geocoding API
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en`)
      if (!geoRes.ok) {
        setError('Failed to locate the city. Geocoding service returned an error.')
        console.error('geocoding error', geoRes.status)
        return
      }

      const geo = await geoRes.json()
      if (!geo || !geo.results || geo.results.length === 0) {
        setError('City not found. Please check the spelling and try again.')
        return
      }

      const top = geo.results[0]
      const lat = top.latitude
      const lon = top.longitude
      const place = `${top.name}${top.country ? `, ${top.country}` : ''}`

      // 2) Fetch current weather from Open-Meteo
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
      if (!weatherRes.ok) {
        setError('Failed to fetch weather from Open-Meteo.')
        console.error('open-meteo error', weatherRes.status)
        return
      }

      const wdata = await weatherRes.json()
      if (!wdata || !wdata.current_weather) {
        setError('No current weather available for that location.')
        return
      }

      const cw = wdata.current_weather
      // Map weathercode to human-friendly description
      const weatherCodeMap = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        56: 'Light freezing drizzle',
        57: 'Dense freezing drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        66: 'Light freezing rain',
        67: 'Heavy freezing rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail',
      }

      const desc = weatherCodeMap[cw.weathercode] || 'Unknown'
      const tempC = typeof cw.temperature === 'number' ? `${cw.temperature}°C` : `${cw.temperature}`

      setWeather({
        city: place,
        temperature: tempC,
        description: desc,
      })
    } catch (err) {
      console.error(err)
      setError('Failed to fetch weather. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setCity('')
    setWeather(null)
    setError('')
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Weather App</h1>

        <form onSubmit={fetchWeather} style={styles.form}>
          <input
            aria-label="City"
            placeholder="Enter city (e.g., London)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={styles.input}
          />

          <div style={styles.controls}>
            <button type="submit" style={styles.button}>
              Get
            </button>
            <button type="button" onClick={clear} style={styles.clearButton}>
              Clear
            </button>
          </div>
        </form>

        <div style={styles.output}>
          {loading && <p style={styles.loading}>Loading...</p>}

          {error && (
            <p style={styles.error}>⚠️ {error}</p>
          )}

          {weather && !error && (
            <div style={styles.result}>
              <h2 style={styles.city}>{weather.city}</h2>
              <p style={styles.temp}>{weather.temperature}</p>
              <p style={styles.desc}>{weather.description}</p>
            </div>
          )}

          {!loading && !error && !weather && (
            <p style={styles.hint}>Type a city and press Get to see the weather.</p>
          )}

          <p style={{ marginTop: 12, fontSize: 12, color: '#666' }}>Data provided by Open-Meteo (no API key required)</p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg,#e0f7fa 0%,#80deea 100%)',
    padding: 20,
    fontFamily: 'Arial, Helvetica, sans-serif',
  },
  card: {
    width: '100%',
    maxWidth: 480,
    background: '#fff',
    borderRadius: 10,
    padding: 20,
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
  },
  title: {
    margin: 0,
    marginBottom: 12,
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    padding: '10px 12px',
    fontSize: 16,
    borderRadius: 6,
    border: '1px solid #d0d7de',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  button: {
    padding: '8px 12px',
    borderRadius: 6,
    border: 'none',
    background: '#1976d2',
    color: '#fff',
    cursor: 'pointer',
  },
  clearButton: {
    padding: '8px 12px',
    borderRadius: 6,
    border: '1px solid #cfd8dc',
    background: '#fff',
    cursor: 'pointer',
  },
  output: {
    minHeight: 120,
  },
  loading: { color: '#1976d2' },
  error: { color: 'crimson' },
  result: { textAlign: 'center' },
  city: { margin: '8px 0 4px', fontSize: 20 },
  temp: { margin: 0, fontSize: 32, fontWeight: 700 },
  desc: { marginTop: 6, color: '#555' },
  hint: { color: '#666' },
}

export default App
