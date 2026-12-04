import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import AccountCard from '../components/AccountCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function AccountsPage() {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getAccounts(user.customerId)
      .then(setAccounts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user.customerId]);

  return (
    <Layout>
      <div className="page-header">
        <h1>My Accounts</h1>
        <p>View balances and status across your linked SmartBank accounts.</p>
      </div>

      <ErrorBanner message={error} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="grid-2">
            {accounts.map((acc) => (
              <AccountCard key={acc.id} account={acc} />
            ))}
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>Account Statements</h2>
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