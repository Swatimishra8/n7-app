import { PhoneScreenHome, PhoneScreenCompliance, PhoneScreenDigital } from './PhoneScreen'

const rows = [
  {
    Screen: PhoneScreenHome,
    title: 'Power up your customer journey',
    body: "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
    checks: ['Customer-On Boarding', 'Managing deposits and withdrawals', 'Transaction management'],
    reverse: false,
  },
  {
    Screen: PhoneScreenCompliance,
    title: 'Stay compliant, stay ahead',
    body: 'Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.',
    checks: ['Configuring New Banking Products', 'Loan disbursal and Loan management', 'Interest Calculation'],
    reverse: true,
  },
  {
    Screen: PhoneScreenDigital,
    title: 'Branchless, by design',
    body: 'Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.',
    checks: ['CRM Activities', 'Transaction management', 'Customer-On Boarding'],
    reverse: false,
  },
]

export default function N7Section() {
  return (
    <section className="n7-section">
      <span className="watermark n7-watermark">N7</span>
      <span className="watermark giant-seven">7</span>
      <div className="blob blob-dark" />

      {rows.map(({ Screen, title, body, checks, reverse }) => (
        <div className={`phone-row${reverse ? ' reverse' : ''}`} key={title}>
          <div className="phone-mockup">
            <div className="phone-screen">
              <Screen />
            </div>
          </div>
          <div className="phone-copy">
            <h4>{title}</h4>
            <p>{body}</p>
            <ul className="check-list">
              {checks.map(c => <li key={c}><span className="tick">✓</span>{c}</li>)}
            </ul>
          </div>
        </div>
      ))}

      {/* Inner CTA */}
      <div className="n7-inner-cta">
        <div className="cta-copy">
          <h2>Take the full advantage of going paper-less now.</h2>
          <p>N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations</p>
        </div>
        <div className="cta-actions">
          <a href="#" className="btn n7-btn-ghost">Contact Us →</a>
          <a href="#" className="btn n7-btn-primary">REQUEST DEMO →</a>
        </div>
      </div>

      {/* OOB card */}
      <div className="oob-card">
        <h3>Digital banking out-of-the-box</h3>
        <p>N7 helps your financial institution improve the client experience, automate and optimize procedures</p>
        <a href="#" className="btn n7-btn-primary">REQUEST DEMO →</a>
        <a href="#" className="learn-more n7-learn-more">learn more <span>→</span></a>
      </div>
    </section>
  )
}
