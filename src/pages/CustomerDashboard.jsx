/**
 * FILE PURPOSE:
 * Renders the main home screen ("Customer Dashboard") after a customer signs in.
 * It loads their active bank accounts, recent deposits/withdrawals, and open
 * support tickets at the same time, calculates their combined balance, and
 * displays everything in a clean bento grid with a cash-flow chart.
 */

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
  // Get the currently logged-in customer so we fetch only their accounts and tickets
  const { user } = useAuth();

  // Store the customer's bank accounts, transaction history, support tickets, loading state, and errors
  const [accounts, setAccounts] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch accounts, transactions, and service requests all at once when the dashboard opens
  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        // Promise.all runs all 3 data requests in parallel so the dashboard loads faster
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

  // Add up the money across all of the customer's active accounts into one grand total
  const totalBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0);

  // Count only tickets that are still active (not yet Resolved or Rejected)
  const openRequests = requests.filter((r) => r.status !== 'Resolved' && r.status !== 'Rejected').length;

  // Take only the 4 most recent transactions for the quick preview table at the bottom left
  const recentTransactions = allTransactions.slice(0, 4);

  return (
    <Layout>
      <div className="customer-dashboard">
        {/* Top Welcome Banner personalized with the signed-in customer's name */}
        <div className="dashboard-header page-header">
          <div>
            <h1>Welcome back, {user.name}</h1>
            <p>Overview of your accounts, recent activity, and service requests.</p>
          </div>
        </div>

        {/* Show a red alert banner if any dashboard data request fails */}
        <ErrorBanner message={error} />

        {/* Show a loading spinner while fetching data, otherwise render the bento dashboard */}
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Top Bento Grid: Hero balance card, 2 KPI cards, and the Credits vs. Debits chart */}
            <section className="dashboard-bento" aria-label="Account overview">
              {/* Primary Hero Card: Total Available Balance & Quick Action Buttons */}
              <article className="balance-hero" aria-labelledby="balance-heading">
                <div className="balance-hero-copy">
                  <h2 id="balance-heading">Available balance</h2>
                  <p className="balance-value">₹{totalBalance.toLocaleString('en-IN')}</p>
                  <p className="balance-meta">
                    Across {accounts.length} active {accounts.length === 1 ? 'account' : 'accounts'}
                  </p>
                </div>
                {/* Shortcut buttons jumping directly to Accounts, Loan Eligibility, or Support */}
                <nav className="balance-actions" aria-label="Account actions">
                  <Link to="/accounts" className="btn btn-primary">View accounts</Link>
                  <Link to="/loan-eligibility" className="btn btn-secondary">Check loan eligibility</Link>
                  <Link to="/service-requests" className="balance-text-link">Get support</Link>
                </nav>
              </article>

              {/* Right-Side KPI Stack: Open Support Tickets & Pre-Approved Loan Offer */}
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

              {/* Full-Width Cash Flow Bar Chart comparing Credits vs. Debits */}
              <div className="dashboard-chart">
                <CashFlowChart transactions={allTransactions} />
              </div>
            </section>

            {/* Bottom Two-Column Grid: Latest 4 Transactions on the left, Service Request Alerts on the right */}
            <div className="grid-2 dashboard-lower-grid">
              {/* Left Card: Recent Transactions Table */}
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
                      {/* Display each of the 4 latest transactions with Indian Rupee formatting */}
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

              {/* Right Card: Customer's Service Request Alerts */}
              <div className="card">
                <div className="section-heading">
                  <h2>Service Request Alerts</h2>
                  <span className="section-note">{requests.length} total</span>
                </div>
                {requests.length === 0 ? (
                  <p className="request-description">No service requests found.</p>
                ) : (
                  <div className="request-list">
                    {/* List each ticket along with its current status badge */}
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