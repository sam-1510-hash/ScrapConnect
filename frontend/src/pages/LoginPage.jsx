import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import RoleTabs from '../components/auth/RoleTabs';

const roleOptions = [
  { value: 'user', label: 'User', icon: 'fas fa-house-user' },
  { value: 'kabadiwala', label: 'ScrapCollector', icon: 'fas fa-people-carry-box' },
  { value: 'recycler', label: 'Recycler', icon: 'fas fa-industry' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [role, setRole] = useState('user');
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!loginId || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = await login(loginId, password, role);
    if (result.success) {
      toast.success(`Welcome back, ${result.data.fullName}!`);
      navigate('/dashboard');
    } else {
      setError(result.message);
      toast.error(result.message);
    }
  };

  return (
    <div className="auth-page">
      <Navbar />

      <section className="auth-section">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="auth-card narrow">
            <div className="auth-header">
              <div className="badge">
                <i className="fas fa-handshake"></i> Welcome back
              </div>
              <h1>Log in to ScrapConnect</h1>
              <p>Access your digital scrap lots and transactions.</p>
            </div>

            {error && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i>
                <span>{error}</span>
              </div>
            )}

            <RoleTabs activeRole={role} onRoleChange={setRole} roles={roleOptions} />

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label>
                  <i className="fas fa-envelope"></i> Email or phone number
                </label>
                <input
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="you@example.com or +91 98765 43210"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-lock"></i> Password
                </label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                <div className="field-hint">
                  <i className="fas fa-info-circle"></i> Password is case-sensitive
                </div>
              </div>

              <div className="auth-options">
                <label className="remember">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember me
                </label>
                <a href="#" className="forgot-link">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                <i className="fas fa-sign-in-alt"></i>{' '}
                {loading ? 'Logging in...' : `Log in as ${role}`}
              </button>
            </form>

            <div className="divider">or continue with</div>

            <div className="social-login">
              <button
                type="button"
                className="social-btn"
                onClick={() => toast('Google login coming soon')}
              >
                <i className="fab fa-google"></i> Google
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => toast('Facebook login coming soon')}
              >
                <i className="fab fa-facebook-f"></i> Facebook
              </button>
            </div>

            <div className="auth-footer">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}