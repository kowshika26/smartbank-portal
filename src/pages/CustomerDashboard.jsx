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
      <div className="customer-dashboard">
        <div className="dashboard-header page-header">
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
            <section className="dashboard-bento" aria-label="Account overview">
              <article className="balance-hero" aria-labelledby="balance-heading">
                <div className="balance-hero-copy">
                  <h2 id="balance-heading">Available balance</h2>
                  <p className="balance-value">₹{totalBalance.toLocaleString('en-IN')}</p>
                  <p className="balance-meta">
                    Across {accounts.length} active {accounts.length === 1 ? 'account' : 'accounts'}
                  </p>
                </div>
                <nav className="balance-actions" aria-label="Account actions">
                  <Link to="/accounts" className="btn btn-primary">View accounts</Link>
                  <Link to="/loan-eligibility" className="btn btn-secondary">Check loan eligibility</Link>
                  <Link to="/service-requests" className="balance-text-link">Get support</Link>
                </nav>
              </article>

              <div className="dashboard-kpis">
                <StatCard
                  title="Open service requests"
                  value={openRequests}
                  subtitle={`${requests.length} total requests`}
                />
                <StatCard
                  title="Pre-approved offer"
                  value="₹5,00,000"
                  subtitle="Indicative loan eligibility"
                />
              </div>

              <div className="dashboard-chart">
                <CashFlowChart transactions={allTransactions} />
              </div>
            </section>

            <div className="grid-2 dashboard-lower-grid">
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
      </div>
    </Layout>
  );
}