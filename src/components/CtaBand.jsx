export default function CtaBand({ watermark, headline, body, className = '' }) {
  return (
    <section className={`cta-band ${className}`}>
      {watermark && <span className="watermark">{watermark}</span>}
      <div className="cta-copy">
        <h2>{headline}</h2>
        <p>{body}</p>
      </div>
      <div className="cta-actions">
        <a href="#" className="btn btn-ghost">Contact Us →</a>
        <a href="#" className="btn btn-primary">REQUEST DEMO →</a>
      </div>
    </section>
  )
}
