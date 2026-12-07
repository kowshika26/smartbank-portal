/**
 * FILE PURPOSE:
 * Acts as a security guard around private pages in the SmartBank portal.
 * Before showing any protected screen, it checks two rules:
 * 1. Is someone actually signed in? (If not, send them back to the login screen.)
 * 2. Does their account role ("customer" or "staff") match what this page allows?
 *    (If a customer tries to open a staff page, redirect them safely to their dashboard.)
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRole }) {
  // Check who is currently signed in using our shared authentication session
  const { user } = useAuth();

  // Rule 1: Block visitors who are not logged in and redirect them to /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Rule 2: If this page requires a specific role ("customer" or "staff") and the
  // signed-in user has a different role, send them to their own home screen instead
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'staff' ? '/staff-console' : '/dashboard'} replace />;
  }

  // Both checks passed—render the requested page normally
  return children;
}