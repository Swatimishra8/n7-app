export default function Hero() {
  return (
    <section className="hero">
      <div className="blob blob-blue" />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>The new foundation of modern banking</h1>
          <p>We drive innovation and growth, provide seamless customer experience and operational excellence</p>
          <div className="hero-actions">
            <a href="#" className="btn btn-primary">REQUEST DEMO →</a>
            <a href="#" className="btn btn-ghost">Contact Us →</a>
          </div>
        </div>
        <div className="hero-visual">
          <div
            className="hero-photo"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80&auto=format&fit=crop')" }}
          />
          <MiniApp />
        </div>
      </div>
    </section>
  )
}

function MiniApp() {
  return (
    <div className="mini-app">
      <div className="ma-top">
        <div className="ma-greet">
          <span className="ma-sub">Good Morning</span>
          <span className="ma-name">Toni Kross</span>
        </div>
        <div className="ma-bell">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#1b1b1b" strokeWidth="2">
            <path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM10 21a2 2 0 0 0 4 0" />
          </svg>
        </div>
      </div>

      <div className="ma-balance">
        <div className="ma-bal-label">Total balance</div>
        <div className="ma-bal-amt">$42,295.00 <span>USD</span></div>
      </div>

      <div className="ma-quick">
        <div className="ma-q">
          <div className="ma-q-ico" style={{ background: '#74f1ae', color: '#055f33' }}>↗</div>
          <span>Fund Transfer</span>
        </div>
        <div className="ma-q">
          <div className="ma-q-ico" style={{ background: '#9280fd', color: '#fff' }}>$</div>
          <span>Add Money</span>
        </div>
        <div className="ma-q">
          <div className="ma-q-ico" style={{ background: '#fda700', color: '#fff' }}>⋯</div>
          <span>More</span>
        </div>
      </div>

      <div className="ma-recent">
        <div className="ma-recent-head">
          <strong>Recent activity</strong>
          <div className="ma-tabs">
            <span>6 Month</span>
            <span>This Day</span>
            <span className="on">This Week</span>
            <span>This Month</span>
          </div>
        </div>
        {[
          { dir: 'in', label: 'Salary',  date: '10 jun 2022', amt: '+$859', cls: 'pos' },
          { dir: 'out', label: 'Coffee',  date: '12 jun 2022', amt: '-$59',  cls: 'neg' },
          { dir: 'in', label: 'Refund',  date: '14 jun 2022', amt: '+$859', cls: 'pos' },
        ].map(tx => (
          <div className="ma-row" key={tx.label}>
            <div className={`ma-row-ico ${tx.dir}`}>{tx.dir === 'in' ? '↙' : '↗'}</div>
            <div className="ma-row-mid"><strong>{tx.label}</strong><span>{tx.date}</span></div>
            <div className={`ma-row-amt ${tx.cls}`}>{tx.amt}</div>
          </div>
        ))}
      </div>

      <nav className="ma-nav">
        <div className="ma-nav-item on">
          <div className="ma-nav-bubble">⌂</div>
          <span>Home</span>
        </div>
        <div className="ma-nav-item"><span className="ma-nav-ico">▭</span><span>Card</span></div>
        <div className="ma-nav-item"><span className="ma-nav-ico">⇄</span><span>Transaction</span></div>
        <div className="ma-nav-item"><span className="ma-nav-ico">○</span><span>Profile</span></div>
      </nav>
    </div>
  )
}
