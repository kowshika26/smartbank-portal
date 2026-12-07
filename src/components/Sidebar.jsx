/**
 * FILE PURPOSE:
 * Renders the left-hand navigation menu ("Sidebar") inside the SmartBank portal.
 * It checks who is currently signed in and displays only the menu links that
 * match their account role—showing the 5 Customer banking links for customers,
 * or the Staff Console link for bank staff members.
 */

import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  // Check who is currently signed in; if nobody is logged in, hide the sidebar completely
  const { user } = useAuth();
  if (!user) return null;

  // Navigation menu items available to Customer accounts
  const customerLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/accounts', label: 'Accounts' },
    { to: '/transactions', label: 'Transactions' },
    { to: '/loan-eligibility', label: 'Loan Eligibility' },
    { to: '/service-requests', label: 'Service Requests' },
  ];

  // Navigation menu items available to Bank Staff accounts
  const staffLinks = [
    { to: '/staff-console', label: 'Staff Console' },
  ];

  // Pick the right menu list based on whether the signed-in user is "staff" or "customer"
  const links = user.role === 'staff' ? staffLinks : customerLinks;

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <p className="sidebar-label">Your workspace</p>

      {/* Render each navigation link and automatically highlight the active page */}
      <nav className="sidebar-links" aria-label="Banking services">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            // NavLink passes isActive=true when the browser URL matches link.to
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-link-mark" aria-hidden="true" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Subtle footer note clarifying that all banking data shown is fictional */}
      <p className="sidebar-footer">Fictional demo portal</p>
    </aside>
  );
}