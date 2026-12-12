const values = [
  {
    icon: 'fas fa-house-user',
    title: 'Accessible for generators',
    desc: 'Simplified digital submission removes friction for households and institutions. No technical expertise or physical visits to recycling facilities required.',
  },
  {
    icon: 'fas fa-people-carry-box',
    title: 'Formalizes informal sector',
    desc: 'Kabadiwalas gain digital infrastructure, fair pricing benchmarks, and direct commercial linkages with authorized recyclers — improving livelihoods and safety.',
  },
  {
    icon: 'fas fa-industry',
    title: 'Enables compliant recycling',
    desc: 'Authorized facilities receive pre-classified, traceable feedstock with verified documentation — supporting regulatory compliance and higher recovery rates.',
  },
  {
    icon: 'fas fa-shield-halved',
    title: 'Ensures full traceability',
    desc: 'Every Scrap Lot carries an immutable digital record — from generation and collection through final processing — enabling auditing, reporting, and accountability.',
  },
];

export default function ValueProps() {
  return (
    <section className="value-section" id="value">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Framework Value</div>
          <h2>Why this model delivers results</h2>
          <p>
            Each tier contributes distinct value — together they form a
            resilient, inclusive, and compliant e-waste management system.
          </p>
        </div>
        <div className="value-grid">
          {values.map((v, i) => (
            <div className="value-card" key={i}>
              <div className="value-icon">
                <i className={v.icon}></i>
              </div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}