const tiers = [
  {
    number: 'Tier 1',
    icon: 'fas fa-mobile-screen-button',
    title: 'E-Waste Generation & Upload',
    tag: 'Source',
    tagIcon: 'fas fa-house',
    description:
      'Households, offices, and institutions register e-waste through the platform — submitting photographic evidence, estimated weight, material category, and pickup coordinates. The system employs AI-based classification to standardize material identification and provide indicative pricing.',
    features: [
      { icon: 'fas fa-camera', text: 'Photo documentation' },
      { icon: 'fas fa-microchip', text: 'AI material classification' },
      { icon: 'fas fa-location-dot', text: 'Geo-tagged pickup' },
      { icon: 'fas fa-calculator', text: 'Preliminary valuation' },
      { icon: 'fas fa-clock', text: 'Scheduled collection' },
    ],
  },
  {
    number: 'Tier 2',
    icon: 'fas fa-truck-pickup',
    title: 'Informal Collector Aggregation',
    tag: 'Collection',
    tagIcon: 'fas fa-people-carry-box',
    description:
      'Registered informal collectors — kabadiwalas — receive pickup assignments, perform on-site verification, weigh materials using calibrated instruments, and confirm the transaction. Each collection generates a unique Scrap Lot identifier with a complete digital audit trail.',
    features: [
      { icon: 'fas fa-map-pin', text: 'Assignment routing' },
      { icon: 'fas fa-weight-scale', text: 'Certified weighing' },
      { icon: 'fas fa-handshake', text: 'Price negotiation' },
      { icon: 'fas fa-qrcode', text: 'Scrap Lot generation' },
      { icon: 'fas fa-wallet', text: 'Digital payment' },
      { icon: 'fas fa-camera', text: 'Handover evidence' },
    ],
  },
  {
    number: 'Tier 3',
    icon: 'fas fa-industry',
    title: 'Authorized Recycler Processing',
    tag: 'Formal Processing',
    tagIcon: 'fas fa-building',
    description:
      'Aggregated e-waste is channeled to authorized recycling facilities. The recycler validates material composition, confirms final weight, and records processing outcomes. The platform maintains a complete chain of custody — from generation through final recovery.',
    features: [
      { icon: 'fas fa-shield-halved', text: 'Verified facilities' },
      { icon: 'fas fa-cubes', text: 'Material validation' },
      { icon: 'fas fa-file-contract', text: 'Digital handover' },
      { icon: 'fas fa-check-double', text: 'Final reconciliation' },
      { icon: 'fas fa-link', text: 'Full traceability' },
      { icon: 'fas fa-chart-line', text: 'Recovery analytics' },
    ],
  },
];

export default function FlowFramework() {
  return (
    <section className="flow-section" id="framework">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Operational Framework</div>
          <h2>Three-tier collection & recycling model</h2>
          <p>
            Each tier plays a critical role in ensuring e-waste moves from the
            point of generation to authorized processing with complete
            accountability.
          </p>
        </div>

        <div className="flow-diagram">
          {tiers.map((tier, idx) => (
            <div key={idx}>
              <div className="layer">
                <div className="layer-number">
                  <i className="fas fa-circle"></i> {tier.number}
                </div>
                <div className="layer-icon">
                  <i className={tier.icon}></i>
                </div>
                <div className="layer-content">
                  <div className="layer-header">
                    <h3>{tier.title}</h3>
                    <span className="layer-tag">
                      <i className={tier.tagIcon}></i> {tier.tag}
                    </span>
                  </div>
                  <p>{tier.description}</p>
                  <div className="layer-features">
                    {tier.features.map((f, i) => (
                      <span key={i} className="feature-pill">
                        <i className={f.icon}></i> {f.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              {idx < tiers.length - 1 && (
                <div className="connector">
                  <div className="connector-line"></div>
                  <i className="fas fa-chevron-down connector-arrow"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}