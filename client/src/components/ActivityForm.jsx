import { useState } from 'react'

export default function ActivityForm({ onSearch, loading }) {
  const [city, setCity] = useState('')
  const [kidsAges, setKidsAges] = useState('')
  const [availability, setAvailability] = useState('')
  const [miles, setMiles] = useState(10)
  const [preferences, setPreferences] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch({ city, kidsAges, availability, miles, preferences })
  }

  function handleClear() {
    setCity('')
    setKidsAges('')
    setAvailability('')
    setMiles(10)
    setPreferences('')
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Find Activities</h2>
      <p className="form-subtitle">Tell us about your family's preferences</p>

      <div className="field">
        <label>📍 City</label>
        <input
          type="text"
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="e.g. San Francisco"
          required
        />
      </div>

      <div className="field">
        <label>😊 Kid Ages</label>
        <input
          type="text"
          value={kidsAges}
          onChange={e => setKidsAges(e.target.value)}
          placeholder="e.g. 5, 8, 12"
          required
        />
      </div>

      <div className="field">
        <label>📅 Date & Time Availability</label>
        <input
          type="text"
          value={availability}
          onChange={e => setAvailability(e.target.value)}
          placeholder="e.g. Saturday afternoon"
          required
        />
      </div>

      <div className="field">
        <label>
          🚗 Maximum Distance: <span className="miles-value">{miles} miles</span>
        </label>
        <input
          type="range"
          min="1"
          max="50"
          value={miles}
          onChange={e => setMiles(Number(e.target.value))}
          className="slider"
        />
        <div className="slider-labels">
          <span>1 mile</span>
          <span>25 miles</span>
          <span>50 miles</span>
        </div>
      </div>

      <div className="field">
        <label>✨ Optional Preferences</label>
        <textarea
          value={preferences}
          onChange={e => setPreferences(e.target.value)}
          placeholder="e.g., indoor activities, educational, budget-friendly"
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Searching...' : '🔍 Search Activities'}
        </button>
        <button type="button" className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>
    </form>
  )
}
