/**
 * FILE PURPOSE:
 * Renders the top navigation bar across the portal, displaying the SmartBank logo,
 * the logged-in user's name, and a Log out button that clears their session.
 */

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  // Get the currently signed-in user's details and the logout function
  const { user, logout } = useAuth();
  // Helper used to redirect the user to another page
  const navigate = useNavigate();

  // Sign the user out and send them back to the login screen
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      {/* Left side: Brand icon and portal title */}
      <div className="navbar-brand">
        <span className="brand-mark" aria-hidden="true">SB</span>
        <span className="brand-name">
          SmartBank
          <span className="brand-divider">BFSI PORTAL</span>
        </span>
      </div>

      {/* Right side: Only show the user's name and Log out button when someone is signed in */}
      {user && (
        <div className="navbar-user">
          <span className="navbar-user-name">{user.name}</span>
          <button
            type="button"
            className="btn"
            onClick={handleLogout}
            style={{
              backgroundColor: 'rgba(56, 189, 248, 0.14)',
              color: '#38BDF8',
              border: '1px solid rgba(56, 189, 248, 0.38)',
              fontWeight: 600,
            }}
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}