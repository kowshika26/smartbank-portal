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
        <div>
          <h1>Welcome back, {user.name}</h1>
          <p>Overview of your accounts, recent activity, and service requests.</p>
        </div>
      </div>

      <ErrorBanner message={error} />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="grid-3 overview-stat-grid">
            <StatCard title="Available Balance" value={`₹${totalBalance.toLocaleString('en-IN')}`} subtitle={`Across ${accounts.length} active accounts`} />
            <StatCard title="Active Service Requests" value={openRequests} subtitle={`${requests.length} total requests raised`} />
            <StatCard title="Pre-Approved Offer" value="₹5,00,000" subtitle="Check instant loan eligibility" />
          </div>

          <div className="card quick-actions">
            <div className="quick-actions-copy">
              <strong>Quick Actions</strong>
              <p>Estimate monthly EMI or raise a banking support ticket.</p>
            </div>
            <div className="quick-actions-links">
              <Link to="/loan-eligibility" className="btn btn-primary">Check Loan Eligibility</Link>
              <Link to="/service-requests" className="btn btn-secondary">Raise Service Request</Link>
            </div>
          </div>

          <CashFlowChart transactions={allTransactions} />

          <div className="grid-2">
            <div className="card">
              <div className="section-heading">
                <h2>Recent Transactions</h2>
                <span className="section-note">Latest account activity</span>
              </div>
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
              <div className="section-heading">
                <h2>Service Request Alerts</h2>
                <span className="section-note">{requests.length} total</span>
              </div>
              {requests.length === 0 ? (
                <p className="request-description">No service requests found.</p>
              ) : (
                <div className="request-list">
                  {requests.map((req) => (
                    <div key={req.id} className="request-item">
                      <div>
                        <strong>{req.category}</strong>
                        <div className="request-description">{req.description}</div>
                      </div>
                      <StatusBadge status={req.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}