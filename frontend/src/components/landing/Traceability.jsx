const traceRows = [
  { label: 'Material', value: 'Copper wire' },
  { label: 'Weight', value: '12.4 kg' },
  { label: 'Collector', value: 'R. Kumar' },
  { label: 'Recycler', value: 'GreenLoop Ltd.' },
  { label: 'Value', value: '₹ 5,280' },
];

export default function Traceability() {
  return (
    <section className="trace-section" id="trace">
      <div className="container">
        <div className="trace-callout">
          <div className="trace-content">
            <h2>Digital Scrap Lot — complete chain of custody</h2>
            <p>
              Each transaction generates a unique, tamper-evident Scrap Lot
              record containing material classification, verified weight,
              collector and recycler identification, agreed compensation, and
              processing confirmation.
            </p>
            <a href="/signup" className="btn btn-light">
              <i className="fas fa-arrow-right"></i> View sample Scrap Lot record
            </a>
          </div>
          <div className="trace-visual">
            <div className="scrap-header">
              <i className="fas fa-qrcode"></i> SL-2025-0042
            </div>
            {traceRows.map((row, i) => (
              <div className="trace-row" key={i}>
                <span className="label">{row.label}</span>
                <span className="value">{row.value}</span>
              </div>
            ))}
            <div className="trace-row">
              <span className="label">Payment</span>
              <span className="trace-badge">Confirmed</span>
            </div>
            <div className="trace-row">
              <span className="label">Handover</span>
              <span className="value">
                <i className="fas fa-check-circle" style={{ color: '#8fd6b9' }}></i> Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}