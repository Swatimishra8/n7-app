export default function ProductCB7() {
  return (
    <>
      {/* CB7 Hero */}
      <section className="product cb7-hero">
        <span className="watermark">CB7</span>
        <div className="prod-image">
          <div className="prod-image-tab" />
          <div
            className="prod-image-inner"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80&auto=format&fit=crop')" }}
          />
        </div>
        <div className="prod-copy">
          <h2>A complete cloud-based core banking.</h2>
          <p>Faster time to market with our cloud-based core banking services</p>
          <a href="#" className="btn btn-primary">REQUEST DEMO →</a>
          <a href="#" className="learn-more">learn more <span>→</span></a>
        </div>
      </section>

      {/* CB7 Features */}
      <section className="product cb7-features">
        <div className="prod-image alt">
          <div className="prod-image-tab" />
          <div
            className="prod-image-inner"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=900&q=80&auto=format&fit=crop')" }}
          />
        </div>
        <div className="prod-copy">
          <h3 className="feat-headline">Run a more efficient, flexible, and digitally connected core banking system</h3>
          <div className="feat-block">
            <strong className="feat-label">What you will get:</strong>
            <div className="feat-grid">
              <ul>
                {['Customer-On Boarding', 'Managing deposits and withdrawals', 'Transaction management', 'Interest Calculation', 'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)'].map(item => (
                  <li key={item}><span className="tick">✓</span>{item}</li>
                ))}
              </ul>
              <ul>
                {['CRM Activities', 'Configuring New Banking Products', 'Loan disbursal and Loan management', 'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.'].map(item => (
                  <li key={item}><span className="tick">✓</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
