export default function CTA() {
  return (
    <section className="cta-section" id="join">
      <div className="container">
        <div className="cta-box">
          <h2>Deploy the framework in your region</h2>
          <p>
            Whether you are a municipality, producer responsibility
            organization, recycler, or collector network — ScrapConnect provides
            the digital infrastructure to formalize e-waste collection at scale.
          </p>
          <div className="cta-buttons">
            <a href="/signup" className="btn btn-primary">
              <i className="fas fa-calendar-check"></i> Schedule a consultation
            </a>
            <a href="/signup" className="btn btn-outline">
              <i className="fas fa-file-lines"></i> Download framework overview
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}