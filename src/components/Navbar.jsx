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
      <div className="navbar-brand">SmartBank BFSI Portal</div>
      {user && (
        <div className="navbar-user">
          <span>{user.name}</span>
          <span className="role-pill">{user.role}</span>
          <button className="btn btn-danger" style={{ padding: '0.35rem 0.75rem' }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
}