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
          <button type="button" className="btn btn-danger" onClick={handleLogout}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}