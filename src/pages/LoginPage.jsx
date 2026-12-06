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
      <div className="card login-card">
        <h1>SmartBank Portal</h1>
        <p className="login-intro">
          Sign in to access Customer Services or Staff Operations
        </p>

        <ErrorBanner message={error} />

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="form-control"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="login-demo">
          <p className="login-demo-title">Quick Demo Credentials:</p>
          <div className="login-demo-actions">
            <button
              type="button"
              className="btn btn-secondary"
              style={{ flex: 1 }}
              onClick={() => { setEmail('customer@smartbank.test'); setPassword('pass123'); }}
            >
              Fill Customer
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ flex: 1 }}
              onClick={() => { setEmail('staff@smartbank.test'); setPassword('admin123'); }}
            >
              Fill Staff
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}