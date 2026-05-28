export function PhoneScreenHome() {
  return (
    <div className="pui">
      <div className="pui-status">9:41</div>
      <div className="pui-header">
        <div className="pui-greeting">
          <span className="pui-hi">Good Morning</span>
          <strong>Toni Kross</strong>
        </div>
        <div className="pui-bell">🔔</div>
      </div>
      <div className="pui-balance">
        <div className="pui-bal-label">Total balance</div>
        <div className="pui-bal-amount">$42,295.00</div>
        <div className="pui-bal-cur">USD</div>
      </div>
      <div className="pui-actions">
        <div className="pui-act"><div className="pui-act-ico" style={{ background: '#74f1ae' }}>↗</div><span>Transfer</span></div>
        <div className="pui-act"><div className="pui-act-ico" style={{ background: '#9280fd' }}>$</div><span>Add</span></div>
        <div className="pui-act"><div className="pui-act-ico" style={{ background: '#fda700' }}>⋯</div><span>More</span></div>
      </div>
      <div className="pui-activity">
        <div className="pui-act-title">Recent activity</div>
        <div className="pui-tx"><div className="pui-tx-ico in">↙</div><div className="pui-tx-info"><b>Salary</b><span>10 jun</span></div><div className="pui-tx-amt pos">+$859</div></div>
        <div className="pui-tx"><div className="pui-tx-ico out">↗</div><div className="pui-tx-info"><b>Coffee</b><span>12 jun</span></div><div className="pui-tx-amt neg">-$59</div></div>
        <div className="pui-tx"><div className="pui-tx-ico in">↙</div><div className="pui-tx-info"><b>Refund</b><span>14 jun</span></div><div className="pui-tx-amt pos">+$859</div></div>
      </div>
      <div className="pui-nav">
        <div className="pui-nav-item active"><span>⌂</span><small>Home</small></div>
        <div className="pui-nav-item"><span>▭</span><small>Card</small></div>
        <div className="pui-nav-item"><span>⇄</span><small>Txn</small></div>
        <div className="pui-nav-item"><span>○</span><small>Profile</small></div>
      </div>
    </div>
  )
}

export function PhoneScreenCompliance() {
  return (
    <div className="pui pui-dark">
      <div className="pui-status">9:41</div>
      <div className="pui-header">
        <div className="pui-greeting">
          <span className="pui-hi">Compliance</span>
          <strong>Dashboard</strong>
        </div>
        <div className="pui-bell">🔒</div>
      </div>
      <div className="pui-cards">
        <div className="pui-stat-card" style={{ background: 'rgba(0,180,253,0.15)' }}>
          <div className="pui-stat-val">98.6%</div>
          <div className="pui-stat-label">Regulatory Score</div>
        </div>
        <div className="pui-stat-card" style={{ background: 'rgba(116,241,174,0.15)' }}>
          <div className="pui-stat-val">24/7</div>
          <div className="pui-stat-label">Risk Monitoring</div>
        </div>
      </div>
      <div className="pui-activity">
        <div className="pui-act-title">Risk Alerts</div>
        <div className="pui-tx"><div className="pui-tx-ico" style={{ background: 'rgba(116,241,174,.2)', color: '#74f1ae' }}>✓</div><div className="pui-tx-info"><b>AML Check</b><span>Passed</span></div><div className="pui-tx-amt pos">Low</div></div>
        <div className="pui-tx"><div className="pui-tx-ico" style={{ background: 'rgba(116,241,174,.2)', color: '#74f1ae' }}>✓</div><div className="pui-tx-info"><b>KYC Verify</b><span>Complete</span></div><div className="pui-tx-amt pos">Clear</div></div>
        <div className="pui-tx"><div className="pui-tx-ico" style={{ background: 'rgba(253,167,0,.2)', color: '#fda700' }}>!</div><div className="pui-tx-info"><b>RTGS Limit</b><span>Review</span></div><div className="pui-tx-amt" style={{ color: '#fda700' }}>Medium</div></div>
      </div>
      <div className="pui-nav">
        <div className="pui-nav-item"><span>⌂</span><small>Home</small></div>
        <div className="pui-nav-item active"><span>🔒</span><small>Comply</small></div>
        <div className="pui-nav-item"><span>⇄</span><small>Txn</small></div>
        <div className="pui-nav-item"><span>○</span><small>Profile</small></div>
      </div>
    </div>
  )
}

export function PhoneScreenDigital() {
  return (
    <div className="pui">
      <div className="pui-status">9:41</div>
      <div className="pui-header">
        <div className="pui-greeting">
          <span className="pui-hi">Digital Branch</span>
          <strong>N7 Banking</strong>
        </div>
        <div className="pui-bell">📱</div>
      </div>
      <div className="pui-map">
        <div className="pui-map-inner">
          <div className="pui-map-pin">📍</div>
          <div className="pui-map-label">Branchless Banking</div>
        </div>
      </div>
      <div className="pui-activity" style={{ marginTop: 8 }}>
        <div className="pui-act-title">Quick Services</div>
        <div className="pui-service-row">
          <div className="pui-svc"><div className="pui-svc-ico" style={{ background: 'rgba(0,180,253,0.2)' }}>💳</div><span>e-Card</span></div>
          <div className="pui-svc"><div className="pui-svc-ico" style={{ background: 'rgba(116,241,174,0.2)' }}>🏦</div><span>Loans</span></div>
          <div className="pui-svc"><div className="pui-svc-ico" style={{ background: 'rgba(250,167,0,0.2)' }}>📊</div><span>Analytics</span></div>
          <div className="pui-svc"><div className="pui-svc-ico" style={{ background: 'rgba(146,128,253,0.2)' }}>🔔</div><span>Alerts</span></div>
        </div>
      </div>
      <div className="pui-nav">
        <div className="pui-nav-item"><span>⌂</span><small>Home</small></div>
        <div className="pui-nav-item"><span>▭</span><small>Card</small></div>
        <div className="pui-nav-item active"><span>📱</span><small>Digital</small></div>
        <div className="pui-nav-item"><span>○</span><small>Profile</small></div>
      </div>
    </div>
  )
}
