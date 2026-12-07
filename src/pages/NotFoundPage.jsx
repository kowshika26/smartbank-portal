/**
 * FILE PURPOSE:
 * Renders a friendly "404 Page Not Found" fallback screen whenever someone
 * types a web address (URL) that does not match any valid page in SmartBank,
 * giving them a clear button to return safely to the login screen.
 */

import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      {/* Large error code and message explaining that the requested web address does not exist */}
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The SmartBank route you requested does not exist.</p>

      {/* Shortcut button sending the user safely back to the SmartBank login page */}
      <Link to="/login" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        Return to Portal Login
      </Link>
    </div>
  );
}