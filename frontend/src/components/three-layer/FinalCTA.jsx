import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section>
      <div className="container">
        <div className="flow-cta">
          <h2>Ready to join the 3-layer flow?</h2>
          <p>
            Whether you're a user with e-waste, a scrapcollector ready to go
            digital, or an authorized recycler — ScrapConnect connects you.
          </p>
          <div className="flow-cta-buttons">
            <Link to="/signup" className="btn btn-primary">
              <i className="fas fa-user-plus"></i> Join as User
            </Link>
            <Link
              to="/signup"
              className="btn btn-primary"
              style={{ background: '#0b5438' }}
            >
              <i className="fas fa-people-carry-box"></i> Join as ScrapCollector
            </Link>
            <Link to="/signup" className="btn btn-outline">
              <i className="fas fa-industry"></i> Register as Recycler
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}