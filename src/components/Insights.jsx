const articles = [
  {
    big: true,
    imgStyle: { background: 'linear-gradient(135deg,#00b4fd,#013acf)' },
    imgContent: (
      <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <circle cx="80" cy="100" r="55" fill="rgba(255,255,255,.10)"/>
        <circle cx="80" cy="100" r="32" fill="rgba(255,255,255,.14)"/>
        <rect x="150" y="50" width="110" height="80" rx="8" fill="rgba(255,255,255,.10)"/>
        <rect x="162" y="62" width="86" height="12" rx="3" fill="rgba(255,255,255,.25)"/>
        <rect x="162" y="82" width="60" height="8" rx="3" fill="rgba(255,255,255,.18)"/>
        <rect x="162" y="98" width="74" height="8" rx="3" fill="rgba(255,255,255,.15)"/>
        <path d="M40 200 L110 155 L200 185 L290 130 L360 160" stroke="rgba(255,255,255,.35)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <circle cx="110" cy="155" r="5" fill="rgba(255,255,255,.6)"/>
        <circle cx="200" cy="185" r="5" fill="rgba(255,255,255,.6)"/>
        <circle cx="290" cy="130" r="5" fill="rgba(255,255,255,.6)"/>
      </svg>
    ),
    kicker: 'getting started',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    big: false,
    imgStyle: { background: 'linear-gradient(135deg,#07193c,#013acf)' },
    imgContent: (
      <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <rect x="20" y="20" width="260" height="120" rx="10" fill="rgba(255,255,255,.06)"/>
        <rect x="32" y="32" width="100" height="12" rx="3" fill="rgba(255,255,255,.2)"/>
        <rect x="32" y="52" width="70" height="8" rx="3" fill="rgba(255,255,255,.12)"/>
        <circle cx="245" cy="80" r="36" fill="rgba(0,180,253,.2)"/>
        <path d="M229 80 L245 64 L261 80 L245 96z" fill="rgba(255,255,255,.3)"/>
      </svg>
    ),
    kicker: 'getting started',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    big: false,
    imgStyle: { background: 'linear-gradient(135deg,#01141b,#0b4b63)' },
    imgContent: (
      <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <path d="M20 130 L80 60 L140 100 L200 40 L280 90" stroke="rgba(0,180,253,.5)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M20 130 L80 60 L140 100 L200 40 L280 90 L280 140 L20 140z" fill="rgba(0,180,253,.08)"/>
        <circle cx="80" cy="60" r="5" fill="rgba(0,180,253,.8)"/>
        <circle cx="140" cy="100" r="5" fill="rgba(0,180,253,.8)"/>
        <circle cx="200" cy="40" r="5" fill="rgba(0,180,253,.8)"/>
      </svg>
    ),
    kicker: 'getting started',
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
]

export default function Insights() {
  return (
    <section className="insights">
      <div className="blob blob-blue blob-left" />
      <aside className="insights-aside">
        <h2>Get yourself up-to-speed on all the things happening in fintech</h2>
        <a href="#" className="btn btn-primary">Insights →</a>
      </aside>

      {articles.map((a, i) => (
        <article className={`article${a.big ? ' big' : ''}`} key={i}>
          <div className={`art-img${a.big ? '' : ' art-img-sm'}`} style={a.imgStyle}>
            {a.imgContent}
          </div>
          <div className="art-body">
            <span className="kicker">{a.kicker}</span>
            <h4>{a.title}</h4>
            <div className="byline"><span>{a.author}</span><span>{a.date}</span></div>
            <a href="#" className="learn-more">read more <span>→</span></a>
          </div>
        </article>
      ))}

      <a href="#" className="learn-more lm-foot">read all insights <span>→</span></a>
    </section>
  )
}
