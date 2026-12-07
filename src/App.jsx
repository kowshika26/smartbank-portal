/**
 * FILE PURPOSE:
 * Acts as the central traffic controller ("router") for the entire SmartBank portal.
 * It wraps every screen in the shared login session (AuthProvider), maps each
 * web address (URL path) to its matching page component, and guards private
 * Customer and Staff pages using ProtectedRoute.
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Import all customer-facing, staff-facing, and fallback screens
import LoginPage from './pages/LoginPage';
import CustomerDashboard from './pages/CustomerDashboard';
import AccountsPage from './pages/AccountsPage';
import TransactionsPage from './pages/TransactionsPage';
import LoanEligibilityPage from './pages/LoanEligibilityPage';
import ServiceRequestsPage from './pages/ServiceRequestsPage';
import StaffConsole from './pages/StaffConsole';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    // Share the logged-in user's session state across every screen in the portal
    <AuthProvider>
      {/* Enable browser URL navigation without full page reloads */}
      <BrowserRouter>
        <Routes>
          {/* Default root path automatically redirects visitors to the Sign-In screen */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Customer-Only Routes: ProtectedRoute blocks unauthenticated users and Staff roles */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRole="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/accounts"
            element={
              <ProtectedRoute allowedRole="customer">
                <AccountsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute allowedRole="customer">
                <TransactionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/loan-eligibility"
            element={
              <ProtectedRoute allowedRole="customer">
                <LoanEligibilityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-requests"
            element={
              <ProtectedRoute allowedRole="customer">
                <ServiceRequestsPage />
              </ProtectedRoute>
            }
          />

          {/* Staff-Only Route: ProtectedRoute blocks Customers from opening the Operations Console */}
          <Route
            path="/staff-console"
            element={
              <ProtectedRoute allowedRole="staff">
                <StaffConsole />
              </ProtectedRoute>
            }
          />

          {/* Catch-all fallback for any unrecognized URL path */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}