export default function RecommendationCard({ recommendation, index }) {
  const { title, emoji, description, location, distance, source } = recommendation

  return (
    <div className="rec-card">
      <div className="rec-number">#{index}</div>
      <div className="rec-emoji">{emoji}</div>
      <div className="rec-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="rec-meta">
          {location && <span>📍 {location}</span>}
          {distance && <span>🚗 {distance}</span>}
        </div>
        {source && (
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="rec-source">
            {source.title}
          </a>
        )}
      </div>
    </div>
  )
}
