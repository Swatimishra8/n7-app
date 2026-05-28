import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <a className="logo" href="#">N7</a>
      <nav className={`nav-links${open ? ' open' : ''}`}>
        <a href="#">solutions <span className="caret">▾</span></a>
        <a href="#">resources <span className="caret">▾</span></a>
        <a href="#">About us</a>
      </nav>
      <div className="nav-cta">
        <a href="#" className="link-mono">Contact Us</a>
        <a href="#" className="btn btn-primary btn-sm">request demo →</a>
      </div>
      <button
        className={`hamburger${open ? ' open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span /><span /><span />
      </button>
    </header>
  )
}
