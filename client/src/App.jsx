import { useState } from 'react'
import ActivityForm from './components/ActivityForm'
import RecommendationCard from './components/RecommendationCard'

export default function App() {
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [formKey, setFormKey] = useState(0)

  async function handleSearch(formData) {
    setLoading(true)
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await res.json()
      setResults(data.recommendations)
    } catch (err) {
      console.error('Search failed:', err)
    } finally {
      setLoading(false)
    }
  }

  function handleNewSearch() {
    setResults(null)
    setFormKey(k => k + 1)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <div className="logo">🎯</div>
          <div>
            <h1>Family Activity Finder</h1>
            <p>Discover perfect activities for your family</p>
          </div>
        </div>
        {results && (
          <button className="new-search-btn" onClick={handleNewSearch}>
            New Search
          </button>
        )}
      </header>

      <main className="main">
        <aside className="sidebar">
          <ActivityForm key={formKey} onSearch={handleSearch} loading={loading} />
        </aside>

        <section className="results">
          {loading && (
            <div className="loading">
              <div className="spinner" />
              <p>Finding activities for your family...</p>
            </div>
          )}

          {!loading && results && (
            <>
              <div className="results-header">
                <div>
                  <h2>Top 5 Recommendations</h2>
                  <p>Perfect matches for your family</p>
                </div>
                <span className="sorted-label">SORTED BY RELEVANCE</span>
              </div>
              <div className="cards">
                {results.map((rec, i) => (
                  <RecommendationCard key={i} recommendation={rec} index={i + 1} />
                ))}
              </div>
            </>
          )}

          {!loading && !results && (
            <div className="empty-state">
              <span>🗺️</span>
              <p>Fill in your family details and click <strong>Search Activities</strong> to get personalized recommendations.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
