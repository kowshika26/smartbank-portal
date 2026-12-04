import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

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
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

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
          <Route
            path="/staff-console"
            element={
              <ProtectedRoute allowedRole="staff">
                <StaffConsole />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}