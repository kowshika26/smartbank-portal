import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-mark" aria-hidden="true">SB</span>
        <span className="brand-name">
          SmartBank
          <span className="brand-divider">BFSI PORTAL</span>
        </span>
      </div>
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