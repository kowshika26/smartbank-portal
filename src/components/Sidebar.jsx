import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();
  if (!user) return null;

  const customerLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/accounts', label: 'Accounts' },
    { to: '/transactions', label: 'Transactions' },
    { to: '/loan-eligibility', label: 'Loan Eligibility' },
    { to: '/service-requests', label: 'Service Requests' },
  ];

  const staffLinks = [
    { to: '/staff-console', label: 'Staff Console' },
  ];

  const links = user.role === 'staff' ? staffLinks : customerLinks;

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <p className="sidebar-label">Your workspace</p>
      <nav className="sidebar-links" aria-label="Banking services">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-link-mark" aria-hidden="true" />
            {link.label}
          </NavLink>
        ))}
      </nav>
      <p className="sidebar-footer">Fictional demo portal</p>
    </aside>
  );
}