const cards = [
  {
    icon: (
      <svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="6" y="14" width="36" height="24" rx="2"/><path d="M6 22h36M14 30h6M26 30h8"/>
      </svg>
    ),
    title: 'Core Banking CB7',
    body: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="14" y="6" width="20" height="36" rx="3"/><path d="M20 12h8M22 36h4"/>
      </svg>
    ),
    title: 'Digital Banking N7',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="39" height="39" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="24" cy="24" r="16"/><path d="M8 24h32M24 8a24 24 0 0 1 0 32M24 8a24 24 0 0 0 0 32"/>
      </svg>
    ),
    title: 'Open Banking',
    body: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="39" height="39" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 40V20l16-12 16 12v20z"/><path d="M20 40V28h8v12"/>
      </svg>
    ),
    title: 'Loan Origination System',
    tag: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="39" height="39" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="8" y="10" width="32" height="28" rx="2"/><path d="M14 18h20M14 24h20M14 30h12"/>
      </svg>
    ),
    title: 'Loan Management System',
    tag: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
]

export default function Solutions() {
  return (
    <section className="solutions">
      <div className="blob blob-blue blob-right" />
      <aside className="solutions-aside">
        <h2>All of our solutions are tailor-made to your needs</h2>
        <a className="btn btn-primary" href="#">request demo →</a>
      </aside>
      <div className="solutions-grid">
        {cards.map(c => (
          <article className="sol-card" key={c.title}>
            {c.tag ? (
              <div className="sol-tag">
                <div className="sol-icon">{c.icon}</div>
                <span className="sol-pill">{c.tag}</span>
              </div>
            ) : (
              <div className="sol-icon">{c.icon}</div>
            )}
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <a href="#" className="learn-more">learn more <span>→</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
