import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '1rem' }}>
      <h1 style={{ fontSize: '3rem', color: '#0284c7' }}>404</h1>
      <h2 style={{ marginBottom: '0.5rem' }}>Page Not Found</h2>
      <p style={{ color: '#64748b', marginBottom: '1.25rem' }}>The SmartBank route you requested does not exist.</p>
      <Link to="/login" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Return to Portal Login
      </Link>
    </div>
  );
}