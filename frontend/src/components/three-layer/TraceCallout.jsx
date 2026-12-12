export default function TraceCallout() {
  return (
    <section>
      <div className="container">
        <div className="trace-callout">
          <div className="trace-callout-content">
            <h2>Every Scrap Lot is traceable</h2>
            <p>
              From the moment a user uploads e-waste to the final handover at
              an authorized recycler, every step is recorded. Weight, price,
              collector, recycler, and payment — all in one digital record.
            </p>
            <a href="#" className="btn">
              <i className="fas fa-qrcode"></i> See a sample Scrap Lot
            </a>
          </div>
          <div className="trace-callout-visual">
            <i className="fas fa-qrcode"></i>
            <span>
              Scrap Lot ID
              <br />
              SL-2025-0042
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}