/**
 * FILE PURPOSE:
 * Renders the "My Accounts" screen where a logged-in customer can view
 * each of their linked SmartBank accounts (such as Savings and Current),
 * see their individual balances and account statuses, and jump straight
 * to the full Transactions ledger.
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import AccountCard from '../components/AccountCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function AccountsPage() {
  // Get the currently signed-in customer so we only load accounts belonging to them
  const { user } = useAuth();

  // Store the customer's list of bank accounts, loading status, and any error message
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch the customer's linked bank accounts from browser storage when this screen opens
  useEffect(() => {
    api.getAccounts(user.customerId)
      .then(setAccounts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user.customerId]);

  return (
    <Layout>
      {/* Top Page Title and Description */}
      <div className="page-header">
        <h1>My Accounts</h1>
        <p>View balances and status across your linked SmartBank accounts.</p>
      </div>

      {/* Show a red alert banner if loading the accounts fails */}
      <ErrorBanner message={error} />

      {/* Show a spinner while fetching accounts, otherwise display the account cards */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {/* Two-column grid rendering one AccountCard for each linked bank account */}
          <div className="grid-2">
            {accounts.map((acc) => (
              <AccountCard key={acc.id} account={acc} />
            ))}
          </div>

          {/* Bottom Card linking directly to the full Transactions ledger */}
          <div className="card">
            <h2 style={{ marginBottom: '0.5rem' }}>Account Statements</h2>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1rem' }}>
              Need a detailed ledger or downloadable CSV statement? Open the Transactions module.
            </p>
            <Link to="/transactions" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              View Full Transactions
            </Link>
          </div>
        </>
      )}
    </Layout>
  );
}