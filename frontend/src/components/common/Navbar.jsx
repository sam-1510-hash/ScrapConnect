import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <nav className="navbar">
        <Link to="/" className="logo">
          <i className="fas fa-recycle"></i> ScrapConnect
        </Link>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#collectors">For Collectors</a>
          <a href="#recyclers">For Recyclers</a>
          <a href="#trace">Traceability</a>

          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button
                onClick={logout}
                className="btn btn-primary"
                style={{ padding: '8px 22px' }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/signup"
                className="btn btn-primary"
                style={{ padding: '8px 22px' }}
              >
                Join now
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}