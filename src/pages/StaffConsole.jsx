import { useEffect, useState } from 'react';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function StaffConsole() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadAll = async () => {
    try {
      setLoading(true);
      const data = await api.getAllServiceRequests();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setFeedback('');
      await api.updateRequestStatus(id, newStatus);
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
      setFeedback(`Updated request #${id} to "${newStatus}".`);
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered = statusFilter === 'All' ? requests : requests.filter((r) => r.status === statusFilter);
  const newCount = requests.filter((r) => r.status === 'New').length;
  const reviewCount = requests.filter((r) => r.status === 'In Review').length;
  const resolvedCount = requests.filter((r) => r.status === 'Resolved').length;

  return (
    <Layout>
      <div className="page-header">
        <h1>Staff Operations Console</h1>
        <p>Monitor customer service queues, filter records, and update SLA request statuses.</p>
      </div>

      <ErrorBanner message={error} />
      {feedback && <div className="alert-success">{feedback}</div>}

      <div className="grid-3">
        <StatCard title="New Requests" value={newCount} subtitle="Awaiting triage" />
        <StatCard title="In Review" value={reviewCount} subtitle="Currently being processed" />
        <StatCard title="Resolved" value={resolvedCount} subtitle="Completed tickets" />
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.1rem' }}>Customer Service Queue</h2>
          <div>
            <label htmlFor="staff-filter" style={{ marginRight: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>Filter Status:</label>
            <select
              id="staff-filter"
              className="form-control"
              style={{ width: 'auto', display: 'inline-block' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="In Review">In Review</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Current Status</th>
                  <th>Update Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((req) => (
                  <tr key={req.id}>
                    <td>{req.id}</td>
                    <td>{req.customerName || req.customerId}</td>
                    <td>{req.category}</td>
                    <td>{req.description}</td>
                    <td>{req.createdAt}</td>
                    <td><StatusBadge status={req.status} /></td>
                    <td>
                      <select
                        aria-label={`Change status for ${req.id}`}
                        className="form-control"
                        style={{ padding: '0.35rem 0.5rem', fontSize: '0.85rem' }}
                        value={req.status}
                        onChange={(e) => handleStatusChange(req.id, e.target.value)}
                      >
                        <option value="New">New</option>
                        <option value="In Review">In Review</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}