import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The SmartBank route you requested does not exist.</p>
      <Link to="/login" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Return to Portal Login
      </Link>
    </div>
  );
}