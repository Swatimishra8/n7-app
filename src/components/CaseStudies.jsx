import { useState } from 'react'

const cases = [
  {
    kicker: 'getting started',
    title: 'How we help brands reach out to more people',
    body: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
    logo: 'Zoomerr',
    illustration: (
      <svg viewBox="0 0 520 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="cg1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#00b4fd"/><stop offset="1" stopColor="#013acf"/>
          </linearGradient>
        </defs>
        <rect width="520" height="380" fill="url(#cg1)"/>
        <circle cx="140" cy="140" r="80" fill="rgba(255,255,255,.10)"/>
        <circle cx="140" cy="140" r="50" fill="rgba(255,255,255,.12)"/>
        <rect x="260" y="60" width="160" height="130" rx="12" fill="rgba(255,255,255,.10)"/>
        <rect x="276" y="80" width="128" height="16" rx="4" fill="rgba(255,255,255,.3)"/>
        <rect x="276" y="106" width="90" height="10" rx="4" fill="rgba(255,255,255,.2)"/>
        <path d="M60 310 L180 240 L280 275 L380 210 L460 250" stroke="rgba(255,255,255,.4)" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <circle cx="180" cy="240" r="7" fill="rgba(255,255,255,.7)"/>
        <circle cx="280" cy="275" r="7" fill="rgba(255,255,255,.7)"/>
        <circle cx="380" cy="210" r="7" fill="rgba(255,255,255,.7)"/>
      </svg>
    ),
  },
  {
    kicker: 'open banking',
    title: 'Connecting ecosystems through open API infrastructure',
    body: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
    logo: 'ArtVenue',
    illustration: (
      <svg viewBox="0 0 520 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="cg2" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0" stopColor="#07193c"/><stop offset="1" stopColor="#0b4b63"/>
          </linearGradient>
        </defs>
        <rect width="520" height="380" fill="url(#cg2)"/>
        <rect x="60" y="60" width="180" height="260" rx="18" fill="rgba(0,180,253,.12)" stroke="rgba(0,180,253,.3)" strokeWidth="1.5"/>
        <rect x="80" y="90" width="140" height="16" rx="4" fill="rgba(255,255,255,.25)"/>
        <rect x="80" y="118" width="100" height="10" rx="3" fill="rgba(255,255,255,.15)"/>
        <rect x="80" y="148" width="140" height="50" rx="8" fill="rgba(0,180,253,.2)"/>
        <circle cx="380" cy="190" r="100" fill="rgba(0,180,253,.08)" stroke="rgba(0,180,253,.25)" strokeWidth="1.5"/>
        <circle cx="380" cy="190" r="65" fill="rgba(0,180,253,.10)" stroke="rgba(0,180,253,.3)" strokeWidth="1.5"/>
        <text x="380" y="198" textAnchor="middle" fontFamily="Archivo" fontSize="32" fill="rgba(255,255,255,.6)" fontWeight="500">API</text>
      </svg>
    ),
  },
  {
    kicker: 'digital transformation',
    title: 'Accelerating growth with core banking modernisation',
    body: 'Our core banking platform helped a leading NBFC cut operational costs by 42% while expanding their digital reach. Full compliance maintained throughout the migration with zero customer disruption.',
    logo: 'kontrastr',
    illustration: (
      <svg viewBox="0 0 520 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="cg3" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#013acf"/><stop offset="1" stopColor="#000d12"/>
          </linearGradient>
        </defs>
        <rect width="520" height="380" fill="url(#cg3)"/>
        <path d="M40 340 L150 180 L260 250 L370 120 L480 200" stroke="rgba(116,241,174,.6)" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M40 340 L150 180 L260 250 L370 120 L480 200 L480 340z" fill="rgba(116,241,174,.06)"/>
        <circle cx="150" cy="180" r="9" fill="rgba(116,241,174,.8)"/>
        <circle cx="260" cy="250" r="9" fill="rgba(116,241,174,.8)"/>
        <circle cx="370" cy="120" r="9" fill="rgba(116,241,174,.8)"/>
        <rect x="280" y="30" width="100" height="50" rx="8" fill="rgba(255,255,255,.08)"/>
        <text x="330" y="62" textAnchor="middle" fontFamily="Archivo" fontSize="18" fill="rgba(116,241,174,.8)" fontWeight="600">+42%</text>
      </svg>
    ),
  },
]

export default function CaseStudies() {
  const [current, setCurrent] = useState(0)
  const c = cases[current]

  function go(idx) {
    setCurrent((idx + cases.length) % cases.length)
  }

  return (
    <section className="case-studies">
      <h2>Our Case Studies</h2>

      <div className="case-carousel">
        <div className="case-card">
          <div className="case-illustration">{c.illustration}</div>
          <div className="case-body">
            <span className="kicker">{c.kicker}</span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <div className="case-foot">
              <div className="case-logo">{c.logo}</div>
              <a href="#" className="btn btn-primary btn-sm">read more →</a>
            </div>
          </div>
        </div>
      </div>

      <div className="carousel-controls">
        <button className="carousel-arrow" onClick={() => go(current - 1)} aria-label="Previous">←</button>
        <div className="dots">
          {cases.map((_, i) => (
            <span key={i} className={i === current ? 'on' : ''} onClick={() => go(i)} />
          ))}
        </div>
        <button className="carousel-arrow" onClick={() => go(current + 1)} aria-label="Next">→</button>
        <a href="#" className="learn-more view-all">view all <span>→</span></a>
      </div>
    </section>
  )
}
