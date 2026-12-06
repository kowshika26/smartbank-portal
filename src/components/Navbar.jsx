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
          <span className="user-avatar" aria-hidden="true">{user.name?.charAt(0)}</span>
          <span className="user-details">
            <span>{user.name}</span>
            <span className="user-role">{user.role}</span>
          </span>
          <button className="btn btn-danger" onClick={handleLogout}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}