const solutions = ['Core Banking CB7', 'Digital Banking N7', 'Open Banking', 'Loan Origination System', 'Loan Management System', 'Digital Transformation']
const n7Links   = ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team', 'Brand Center']
const socials   = ['LinkedIn', 'X']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="blob blob-blue blob-foot" />
      <div className="foot-brand">
        <span className="foot-n7">N7</span>
      </div>
      <div className="foot-grid">
        <div className="foot-col">
          <h5>London</h5>
          <p>Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.</p>
          <h5 className="mt">Solutions</h5>
          <ul className="foot-links">
            {solutions.map(l => <li key={l}><a href="#">{l} →</a></li>)}
          </ul>
        </div>
        <div className="foot-col">
          <h5>Dubai</h5>
          <p>Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates</p>
          <h5 className="mt">N7 Banking</h5>
          <ul className="foot-links">
            {n7Links.map(l => <li key={l}><a href="#">{l} →</a></li>)}
          </ul>
        </div>
        <div className="foot-col">
          <h5>Pune</h5>
          <p>Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India</p>
          <h5 className="mt">Our Socials</h5>
          <ul className="foot-links">
            {socials.map(l => <li key={l}><a href="#">{l} →</a></li>)}
          </ul>
        </div>
      </div>
      <div className="foot-fine">
        Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
      </div>
    </footer>
  )
}
