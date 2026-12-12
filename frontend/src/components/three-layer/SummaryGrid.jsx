const summaryItems = [
  {
    icon: 'fas fa-house-user',
    title: 'Easy for users',
    desc: 'No need to find a recycler. Just upload, schedule a pickup, and get paid fairly.',
  },
  {
    icon: 'fas fa-people-carry-box',
    title: 'Empowers ScrapCollectors',
    desc: 'Informal collectors get digital tools, fair prices, and direct access to formal recyclers.',
  },
  {
    icon: 'fas fa-recycle',
    title: 'Formal recycling',
    desc: 'Authorized centres receive traceable, pre-identified e-waste — improving compliance and recovery.',
  },
  {
    icon: 'fas fa-shield-halved',
    title: 'Full traceability',
    desc: 'Every Scrap Lot has a unique digital record — from upload to final recycling.',
  },
];

export default function SummaryGrid() {
  return (
    <section className="flow-summary">
      <div className="container">
        <h2 className="section-title">Why this 3-layer model works</h2>
        <p className="section-sub">
          Each layer adds value — together they create a transparent, fair, and
          traceable e-waste ecosystem.
        </p>
        <div className="summary-grid">
          {summaryItems.map((item, i) => (
            <div className="summary-card" key={i}>
              <i className={item.icon}></i>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}