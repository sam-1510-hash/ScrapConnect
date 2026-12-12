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

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  city: '',
  // Collector
  serviceRadius: 10,
  idType: '',
  idNumber: '',
  // Recycler
  companyName: '',
  licenseNumber: '',
  materialsAccepted: [],
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [role, setRole] = useState('user');
  const [form, setForm] = useState(initialForm);
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, multiple, options } = e.target;
    if (multiple) {
      const selected = Array.from(options)
        .filter((o) => o.selected)
        .map((o) => o.value);
      setForm((p) => ({ ...p, [name]: selected }));
    } else {
      setForm((p) => ({ ...p, [name]: type === 'number' ? Number(value) : value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.phone || !form.password) {
      toast.error('Please fill all required fields');
      return;
    }
    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    if (!agree) {
      toast.error('Please agree to the Terms of Service');
      return;
    }

    const payload = { ...form, role };

    // Clean up based on role
    if (role !== 'kabadiwala') {
      delete payload.serviceRadius;
      delete payload.idType;
      delete payload.idNumber;
    }
    if (role !== 'recycler') {
      delete payload.companyName;
      delete payload.licenseNumber;
      delete payload.materialsAccepted;
    }

    const result = await register(payload);
    if (result.success) {
      toast.success(`Welcome to ScrapConnect, ${form.fullName}!`);
      navigate('/');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="auth-page">
      <Navbar />

      <section className="auth-section">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="auth-card">
            <div className="auth-header">
              <div className="badge">
                <i className="fas fa-handshake"></i> Join the circular economy
              </div>
              <h1>Create your account</h1>
              <p>Start turning scrap into a traceable digital asset.</p>
            </div>

            <RoleTabs activeRole={role} onRoleChange={setRole} roles={roleOptions} />

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                {/* Common fields */}
                <div className="form-group">
                  <label>
                    <i className="fas fa-user"></i> Full name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Kumar"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-envelope"></i> Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-phone"></i> Phone number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-location-dot"></i> City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai"
                  />
                </div>

                <div className="form-group full-width">
                  <label>
                    <i className="fas fa-lock"></i> Password
                  </label>
                  <div className="password-wrapper">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Minimum 8 characters"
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
                    <i className="fas fa-info-circle"></i> Minimum 8 characters
                  </div>
                </div>

                {/* Kabadiwala-only fields */}
                {role === 'kabadiwala' && (
                  <>
                    <div className="form-group">
                      <label>
                        <i className="fas fa-route"></i> Service radius (km)
                      </label>
                      <input
                        type="number"
                        name="serviceRadius"
                        value={form.serviceRadius}
                        onChange={handleChange}
                        min="1"
                        max="50"
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <i className="fas fa-id-card"></i> ID type
                      </label>
                      <select
                        name="idType"
                        value={form.idType}
                        onChange={handleChange}
                      >
                        <option value="">Select ID type</option>
                        <option value="aadhaar">Aadhaar Card</option>
                        <option value="voter">Voter ID</option>
                        <option value="pan">PAN Card</option>
                        <option value="driving">Driving License</option>
                      </select>
                    </div>

                    <div className="form-group full-width">
                      <label>
                        <i className="fas fa-hashtag"></i> ID number
                      </label>
                      <input
                        type="text"
                        name="idNumber"
                        value={form.idNumber}
                        onChange={handleChange}
                        placeholder="Enter your ID number"
                      />
                    </div>
                  </>
                )}

                {/* Recycler-only fields */}
                {role === 'recycler' && (
                  <>
                    <div className="form-group full-width">
                      <label>
                        <i className="fas fa-building"></i> Company / Facility name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="e.g. GreenLoop Recycling Pvt. Ltd."
                      />
                    </div>

                    <div className="form-group full-width">
                      <label>
                        <i className="fas fa-file-contract"></i> Authorization / License number
                      </label>
                      <input
                        type="text"
                        name="licenseNumber"
                        value={form.licenseNumber}
                        onChange={handleChange}
                        placeholder="e.g. CPCB/2025/XXXX"
                      />
                      <div className="field-hint">
                        <i className="fas fa-shield-alt"></i> Verified before listing
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label>
                        <i className="fas fa-cubes"></i> Materials accepted
                      </label>
                      <select
                        name="materialsAccepted"
                        multiple
                        value={form.materialsAccepted}
                        onChange={handleChange}
                        style={{ height: 'auto', minHeight: 120, padding: '14px 18px' }}
                      >
                        <option value="copper">Copper</option>
                        <option value="aluminium">Aluminium</option>
                        <option value="steel">Steel / Iron</option>
                        <option value="plastic">Plastic</option>
                        <option value="e-waste">E-waste</option>
                        <option value="paper">Paper / Cardboard</option>
                        <option value="glass">Glass</option>
                        <option value="battery">Battery</option>
                      </select>
                      <div className="field-hint">
                        <i className="fas fa-info-circle"></i> Hold Ctrl / Cmd to select multiple
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Terms */}
              <div className="terms">
                <input
                  type="checkbox"
                  id="termsCheck"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                <label htmlFor="termsCheck">
                  I agree to the <a href="#">Terms of Service</a> and{' '}
                  <a href="#">Privacy Policy</a>. I understand that ScrapConnect
                  creates digital records for traceability.
                </label>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                <i className="fas fa-user-plus"></i>{' '}
                {loading ? 'Creating account...' : `Join as ${role}`}
              </button>
            </form>

            <div className="auth-footer">
              Already have an account? <Link to="/login">Log in</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}