import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import CashFlowChart from '../components/CashFlowChart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        const [accData, txData, reqData] = await Promise.all([
          api.getAccounts(user.customerId),
          api.getTransactions(),
          api.getServiceRequests(user.customerId),
        ]);
        setAccounts(accData);
        setAllTransactions(txData);
        setRequests(reqData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [user.customerId]);

  const totalBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0);
  const openRequests = requests.filter((r) => r.status !== 'Resolved' && r.status !== 'Rejected').length;
  const recentTransactions = allTransactions.slice(0, 4);

  return (
    <Layout>
      <div className="page-header">
        <h1>Welcome back, {user.name}</h1>
        <p>Overview of your accounts, recent activity, and service requests.</p>
      </div>

      <ErrorBanner message={error} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="grid-3">
            <StatCard title="Available Balance" value={`₹${totalBalance.toLocaleString('en-IN')}`} subtitle={`Across ${accounts.length} active accounts`} />
            <StatCard title="Active Service Requests" value={openRequests} subtitle={`${requests.length} total requests raised`} />
            <StatCard title="Pre-Approved Offer" value="₹5,00,000" subtitle="Check instant loan eligibility" />
          </div>

          <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <strong>Quick Actions</strong>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Estimate monthly EMI or raise a banking support ticket.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/loan-eligibility" className="btn btn-primary" style={{ textDecoration: 'none' }}>Check Loan Eligibility</Link>
              <Link to="/service-requests" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Raise Service Request</Link>
            </div>
          </div>

          <CashFlowChart transactions={allTransactions} />

          <div className="grid-2">
            <div className="card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Recent Transactions</h2>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Type</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((tx) => (
                      <tr key={tx.id}>
                        <td>{tx.date}</td>
                        <td>{tx.description}</td>
                        <td><StatusBadge status={tx.type} /></td>
                        <td>₹{Number(tx.amount).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Service Request Alerts</h2>
              {requests.length === 0 ? (
                <p style={{ color: '#64748b' }}>No service requests found.</p>
              ) : (
                requests.map((req) => (
                  <div key={req.id} style={{ padding: '0.75rem 0', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{req.category}</strong>
                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{req.description}</div>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}