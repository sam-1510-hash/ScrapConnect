const metrics = [
  { value: '3', label: 'Integrated operational tiers' },
  { value: '100%', label: 'Digital chain of custody' },
  { value: '24/7', label: 'Real-time tracking capability' },
  { value: '0', label: 'Manual paperwork required' },
];

export default function Metrics() {
  return (
    <section className="metrics-section">
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((m, i) => (
            <div className="metric-item" key={i}>
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}