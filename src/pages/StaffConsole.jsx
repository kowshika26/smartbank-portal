/**
 * FILE PURPOSE:
 * Renders the "Staff Operations Console" screen for bank staff members.
 * It loads all customer service tickets from browser storage, shows live
 * summary counters (New, In Review, Resolved), lets staff filter tickets
 * by status, and updates ticket statuses in real time so customers can
 * track progress on their end.
 */

import { useEffect, useState } from 'react';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function StaffConsole() {
  // Store the full list of customer service tickets loaded from storage
  const [requests, setRequests] = useState([]);
  // Store which status dropdown filter is currently selected ("All", "New", "In Review", etc.)
  const [statusFilter, setStatusFilter] = useState('All');
  // Track whether data is still loading, plus any error or green success messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Fetch all customer service tickets across the bank from our mock API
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

  // Run loadAll() automatically once when the Staff Console first opens on screen
  useEffect(() => {
    loadAll();
  }, []);

  // Runs whenever a staff member picks a new status from a ticket's dropdown menu
  const handleStatusChange = async (id, newStatus) => {
    try {
      setFeedback('');
      // Step 1: Save the updated status into browser storage via api.js
      await api.updateRequestStatus(id, newStatus);
      // Step 2: Update the matching ticket row immediately on screen without reloading the page
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
      // Step 3: Show a green confirmation banner at the top of the page
      setFeedback(`Updated request #${id} to "${newStatus}".`);
    } catch (err) {
      setError(err.message);
    }
  };

  // Narrow down the visible table rows if the staff member chose a specific status filter
  const filtered = statusFilter === 'All' ? requests : requests.filter((r) => r.status === statusFilter);

  // Count how many total tickets sit in each stage for the 3 summary cards at the top
  const newCount = requests.filter((r) => r.status === 'New').length;
  const reviewCount = requests.filter((r) => r.status === 'In Review').length;
  const resolvedCount = requests.filter((r) => r.status === 'Resolved').length;

  return (
    <Layout>
      {/* Top Page Title and Description */}
      <div className="page-header">
        <h1>Staff Operations Console</h1>
        <p>Monitor customer service queues, filter records, and update SLA request statuses.</p>
      </div>

      {/* Show red error alert or green confirmation banner when a status changes */}
      <ErrorBanner message={error} />
      {feedback && <div className="alert-success">{feedback}</div>}

      {/* Top 3 KPI Summary Cards showing live ticket counts by stage */}
      <div className="grid-3">
        <StatCard title="New Requests" value={newCount} subtitle="Awaiting triage" />
        <StatCard title="In Review" value={reviewCount} subtitle="Currently being processed" />
        <StatCard title="Resolved" value={resolvedCount} subtitle="Completed tickets" />
      </div>

      {/* Main Ticket Queue Card */}
      <div className="card">
        {/* Table Header with Status Filter Dropdown on the right */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2>Customer Service Queue</h2>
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

        {/* Show a loading spinner while fetching tickets, otherwise render the queue table */}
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
                {/* Render one table row per filtered customer service ticket */}
                {filtered.map((req) => (
                  <tr key={req.id}>
                    <td>{req.id}</td>
                    <td>{req.customerName || req.customerId}</td>
                    <td>{req.category}</td>
                    <td>{req.description}</td>
                    <td>{req.createdAt}</td>
                    {/* Color-coded status pill (e.g., New, In Review, Resolved) */}
                    <td><StatusBadge status={req.status} /></td>
                    {/* Dropdown menu allowing staff to change this ticket's status */}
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