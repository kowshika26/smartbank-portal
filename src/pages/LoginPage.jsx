import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorBanner from '../components/ErrorBanner';

export default function LoginPage() {
  const [email, setEmail] = useState('customer@smartbank.test');
  const [password, setPassword] = useState('pass123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Both email and password are required.');
      return;
    }

    try {
      setLoading(true);
      const user = await login(email, password);
      navigate(user.role === 'staff' ? '/staff-console' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Ensure JSON Server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-story" aria-labelledby="login-story-heading">
        <div className="login-story-top">
          <a className="login-brand" href="/" aria-label="SmartBank home">
            <span className="brand-mark" aria-hidden="true">SB</span>
            <span>SmartBank Portal</span>
          </a>
          
        </div>

        <div className="login-story-content">
          <h1 id="login-story-heading">Your banking, in clear view.</h1>
          <p className="login-story-copy">
            Review accounts, follow recent activity, and manage everyday service requests from one place.
          </p>
          <ul className="login-feature-list" aria-label="Portal features">
            <li>Accounts</li>
            <li>Activity</li>
            <li>Service requests</li>
          </ul>

          <div className="portfolio-preview">
            <div className="portfolio-preview-head">
              <span className="portfolio-preview-title">A clearer account overview</span>
              
            </div>
            <svg className="portfolio-figure" viewBox="0 0 520 132" fill="none" role="img" aria-label="Illustrative account activity chart">
              <path d="M1 106.5H519" stroke="rgba(226,234,222,.18)" />
              <path d="M1 70.5H519" stroke="rgba(226,234,222,.12)" strokeDasharray="3 7" />
              <path d="M1 34.5H519" stroke="rgba(226,234,222,.12)" strokeDasharray="3 7" />
              <path d="M1 101C43 98 50 79 92 83C134 87 152 51 193 58C234 65 247 74 291 55C335 36 351 47 390 35C429 23 456 32 519 12V132H1V101Z" fill="url(#activity-fill)" />
              <path d="M1 101C43 98 50 79 92 83C134 87 152 51 193 58C234 65 247 74 291 55C335 36 351 47 390 35C429 23 456 32 519 12" stroke="#b8d39e" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="390" cy="35" r="4.5" fill="#e1c47f" stroke="#14251f" strokeWidth="2" />
              <defs>
                <linearGradient id="activity-fill" x1="260" y1="12" x2="260" y2="132" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#b8d39e" stopOpacity=".2" />
                  <stop offset="1" stopColor="#b8d39e" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="portfolio-summary" aria-hidden="true">
              <span>Account overview</span>
              <span>Recent activity</span>
              <span>Support status</span>
            </div>
          </div>
        </div>

        
      </section>

      <section className="login-form-side" aria-label="Sign in">
        <div className="login-card">
          <h2>Welcome back</h2>
          <p className="login-intro">Sign in to continue to Customer Services or Staff Operations.</p>

          <ErrorBanner message={error} />

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                className="form-control"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="form-control"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary login-submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="login-demo">
            
            <div className="login-demo-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setEmail('customer@smartbank.test'); setPassword('pass123'); }}
              >
                Fill customer details
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setEmail('staff@smartbank.test'); setPassword('admin123'); }}
              >
                Fill staff details
              </button>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}