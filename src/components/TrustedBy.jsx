const logos = [
  {
    name: 'SHELLS',
    icon: <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z"/></svg>,
  },
  {
    name: 'SmartFinder',
    icon: <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="9" r="7"/><circle cx="9" cy="9" r="3"/></svg>,
  },
  {
    name: 'Zoomerr',
    icon: <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 9h14M9 2l5 7-5 7-5-7z"/></svg>,
  },
  {
    name: 'ArtVenue',
    icon: <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="5" width="14" height="10" rx="1.5"/><path d="M6 5V4a3 3 0 0 1 6 0v1"/></svg>,
  },
  {
    name: 'kontrastr',
    icon: <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 14l4-10 2 5 2-3 2 8"/></svg>,
  },
  {
    name: 'WAVESMARATHON',
    icon: <svg viewBox="0 0 18 18" width="12" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 2v14M5 5l4-3 4 3M5 13l4 3 4-3"/></svg>,
  },
]

export default function TrustedBy() {
  return (
    <section className="trusted">
      <span className="trusted-label">trusted by:</span>
      <div className="trusted-logos">
        {logos.map(l => (
          <div className="logo-item" key={l.name}>
            {l.icon}
            {l.name}
          </div>
        ))}
      </div>
    </section>
  )
}
