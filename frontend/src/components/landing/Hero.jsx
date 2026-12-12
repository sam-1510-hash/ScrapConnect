export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-badge">
          <i className="fas fa-circle"></i> E-Waste Collection Framework
        </div>
        <h1>
          Bridging <span className="highlight">informal collection</span>
          <br />
          with formal recycling
        </h1>
        <p>
          A structured, three-tier digital framework that connects households,
          informal collectors, and authorized recycling facilities — creating a
          transparent, traceable, and inclusive e-waste ecosystem.
        </p>
        <div className="hero-meta">
          <span><i className="fas fa-check-circle"></i> AI-powered material identification</span>
          <span><i className="fas fa-check-circle"></i> Real-time traceability</span>
          <span><i className="fas fa-check-circle"></i> Formal-informal integration</span>
        </div>
        <div className="hero-cta">
          <a href="/signup" className="btn btn-primary">
            <i className="fas fa-user-plus"></i> Get Started
          </a>
          <a href="#framework" className="btn btn-outline">
            <i className="fas fa-play-circle"></i> Explore Framework
          </a>
        </div>
      </div>
    </section>
  );
}