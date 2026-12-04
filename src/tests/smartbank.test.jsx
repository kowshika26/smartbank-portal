import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { calculateEMI } from '../pages/LoanEligibilityPage';
import StatusBadge from '../components/StatusBadge';
import LoginPage from '../pages/LoginPage';

describe('SmartBank Automated Tests', () => {
  // Test 1: Utility function test (EMI Formula)
  it('calculates monthly loan EMI accurately', () => {
    const emi = calculateEMI(300000, 10.5, 24);
    expect(emi).toBe(13913);
  });

  // Test 2: Component rendering test (StatusBadge)
  it('renders StatusBadge with expected text and styling', () => {
    render(<StatusBadge status="Eligible" />);
    const badge = screen.getByText('Eligible');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('badge-green');
  });

  // Test 3: Form validation component test (LoginPage)
  it('displays validation error when login fields are empty', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <LoginPage />
        </BrowserRouter>
      </AuthProvider>
    );

    const emailInput = screen.getByLabelText(/Email Address/i);
    fireEvent.change(emailInput, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    expect(screen.getByRole('alert')).toHaveTextContent('Both email and password are required.');
  });
});