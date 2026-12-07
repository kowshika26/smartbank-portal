/**
 * FILE PURPOSE:
 * Renders the sign-in screen ("Login Page") for the SmartBank portal.
 * On the left, it introduces the portal with sample portfolio highlights;
 * on the right, it provides a login form plus one-click demo buttons that
 * automatically fill in sample Customer or Bank Staff credentials and send
 * each user to their matching workspace after signing in.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorBanner from '../components/ErrorBanner';

export default function LoginPage() {
  // Store the email and password typed into the form (pre-filled with demo customer credentials)
  const [email, setEmail] = useState('customer@smartbank.test');
  const [password, setPassword] = useState('pass123');
  // Store any login error message and whether the sign-in request is currently running
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Get the shared login function from AuthContext and the router helper to switch pages
  const { login } = useAuth();
  const navigate = useNavigate();

  // Runs when the user clicks "Sign in"
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the browser from reloading the entire page on form submit
    setError('');

    // Basic check to make sure neither the email nor password field was left blank
    if (!email.trim() || !password.trim()) {
      setError('Both email and password are required.');
      return;
    }

    try {
      setLoading(true);
      // Verify the credentials via AuthContext and retrieve the signed-in user's profile
      const user = await login(email, password);
      // Send bank staff members to the Staff Operations Console and customers to their Dashboard
      navigate(user.role === 'staff' ? '/staff-console' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Ensure JSON Server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Left Side: Brand Story, Feature Highlights, and Illustrative Portfolio Preview */}
      <section className="login-story" aria-labelledby="login-story-heading">
        <div className="login-story-top">
          <a className="login-brand" href="/" aria-label="SmartBank home">
            <span className="brand-mark" aria-hidden="true">SB</span>
            <span>SmartBank Portal</span>
          </a>
        </div>

        <div className="login-story-content">
          <h1 id="login-story-heading">A clearer view of everyday banking.</h1>
          <p className="login-story-copy">
            Review accounts, follow recent activity, and manage service requests in one focused workspace.
          </p>
          <ul className="login-feature-list" aria-label="Portal features">
            <li>Accounts</li>
            <li>Activity</li>
            <li>Service requests</li>
          </ul>

          {/* Three badges clarifying that this is an educational demo using fictional data */}
          <div className="login-trust-badges" aria-label="Portal information">
            <span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 2.5 16 5v4.3c0 3.8-2.5 6.4-6 8.2-3.5-1.8-6-4.4-6-8.2V5l6-2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="m7.4 9.8 1.7 1.7 3.6-3.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Role-based demo access
            </span>
            <span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5.5h14M5.2 3.5v4M14.8 3.5v4M4.5 9h11v7.5h-11V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7.2 12.5h5.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Fictional sample data
            </span>
            <span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 3.5h12v13H4zM7 7h6M7 10h6M7 13h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Educational prototype
            </span>
          </div>

          {/* Decorative preview card showing a sample account trend line and key figures */}
          <div className="portfolio-preview">
            <div className="portfolio-preview-head">
              <span className="portfolio-preview-title">Sample portfolio snapshot</span>
              <span className="portfolio-preview-label">Illustrative customer data</span>
            </div>
            <svg className="portfolio-figure" viewBox="0 0 520 132" fill="none" role="img" aria-label="Illustrative account activity chart">
              <path d="M1 106.5H519" stroke="rgba(226,234,222,.18)" />
              <path d="M1 70.5H519" stroke="rgba(226,234,222,.12)" strokeDasharray="3 7" />
              <path d="M1 34.5H519" stroke="rgba(226,234,222,.12)" strokeDasharray="3 7" />
              <path d="M1 101C43 98 50 79 92 83C134 87 152 51 193 58C234 65 247 74 291 55C335 36 351 47 390 35C429 23 456 32 519 12V132H1V101Z" fill="url(#activity-fill)" />
              <path d="M1 101C43 98 50 79 92 83C134 87 152 51 193 58C234 65 247 74 291 55C335 36 351 47 390 35C429 23 456 32 519 12" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="390" cy="35" r="4.5" fill="#10b981" stroke="#111827" strokeWidth="2" />
              <defs>
                <linearGradient id="activity-fill" x1="260" y1="12" x2="260" y2="132" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38bdf8" stopOpacity=".2" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="portfolio-summary">
              <span>
                <small>Sample balance</small>
                <strong>₹1,69,700</strong>
              </span>
              <span>
                <small>Active accounts</small>
                <strong>02</strong>
              </span>
              <span>
                <small>Open requests</small>
                <strong>02</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Side: Sign-In Form and One-Click Demo Credential Buttons */}
      <section className="login-form-side" aria-label="Sign in">
        <div className="login-card">
          <h2>Welcome back</h2>
          <p className="login-intro">Sign in to continue to Customer Services or Staff Operations.</p>

          {/* Show a red alert banner if the email/password is invalid or empty */}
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

          {/* Quick-fill buttons so evaluators can switch between Customer and Staff roles in one click */}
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