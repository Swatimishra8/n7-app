const items = ['N7', 'CB7', 'N7', 'CB7', 'N7', 'CB7', 'N7', 'CB7']

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((name, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <span>{name}</span>
            <span className="wave-arrow">→</span>
            <em>Say</em>
            <span className="wave">👋</span>
            <em>to the new way of banking</em>
            <span className="marquee-sep">◇</span>
          </span>
        ))}
      </div>
    </div>
  )
}
