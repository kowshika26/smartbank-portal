/**
 * FILE PURPOSE:
 * Renders the "Customer Service Requests" screen where customers can submit
 * new banking support tickets (such as ordering a cheque book or reporting a
 * card issue) and track each ticket's progress step-by-step from "New" to
 * "In Review" and "Resolved".
 */

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function ServiceRequestsPage() {
  // Get the currently logged-in customer so we only show and create tickets under their account
  const { user } = useAuth();

  // Store the customer's list of submitted tickets, form inputs, and status/error messages
  const [requests, setRequests] = useState([]);
  const [category, setCategory] = useState('Cheque Book');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all service tickets belonging to the logged-in customer from browser storage
  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await api.getServiceRequests(user.customerId);
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load the customer's ticket history automatically when this screen opens
  useEffect(() => {
    loadRequests();
  }, [user.customerId]);

  // Runs when the customer clicks "Submit Request" to raise a new banking ticket
  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop the browser from refreshing the page on form submit
    setFormError('');
    setSuccessMsg('');

    // Require at least 10 characters so staff receive a clear explanation of the issue
    if (description.trim().length < 10) {
      setFormError('Please provide at least 10 characters describing your request.');
      return;
    }

    try {
      // Save the new ticket to browser storage with an initial status of "New"
      await api.createServiceRequest({
        customerId: user.customerId,
        customerName: user.name,
        category,
        description: description.trim(),
        status: 'New',
        createdAt: new Date().toISOString().split('T')[0],
      });
      // Clear the description box, show a green confirmation message, and refresh the list on the right
      setDescription('');
      setSuccessMsg('Service request submitted successfully.');
      loadRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  // Ordered stages used to highlight how far along an active ticket has progressed
  const timelineSteps = ['New', 'In Review', 'Resolved'];

  return (
    <Layout>
      {/* Top Page Title and Subtitle */}
      <div className="page-header">
        <h1>Customer Service Requests</h1>
        <p>Raise new banking service tickets and monitor resolution status.</p>
      </div>

      {/* Show red error alert if loading/saving fails, or green banner when a ticket is submitted */}
      <ErrorBanner message={error} />
      {successMsg && <div className="alert-success">{successMsg}</div>}

      {/* Two-column layout: New ticket form on the left, live ticket history on the right */}
      <div className="grid-2">
        {/* Left Card: Form to Submit a New Banking Service Ticket */}
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>Raise New Request</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="sr-category">Request Type</label>
              <select id="sr-category" className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Cheque Book">Cheque Book Request</option>
                <option value="Contact Update">Contact / Address Update</option>
                <option value="Card Issue">Debit / Credit Card Issue</option>
                <option value="Account Statement">Official Account Statement</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="sr-desc">Request Details</label>
              <textarea
                id="sr-desc"
                rows="4"
                className="form-control"
                placeholder="Describe your request clearly..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {/* Show validation warning if the description is shorter than 10 characters */}
              {formError && <div className="error-text">{formError}</div>}
            </div>

            <button type="submit" className="btn btn-primary">Submit Request</button>
          </form>
        </div>

        {/* Right Card: Customer's Ticket History and Step-by-Step Progress Tracker */}
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>My Request History & Timeline</h2>
          {loading ? (
            <LoadingSpinner />
          ) : requests.length === 0 ? (
            <p style={{ color: '#64748b' }}>No requests raised yet.</p>
          ) : (
            // Render a card for each submitted service ticket
            requests.map((req) => (
              <div key={req.id} style={{ padding: '0.9rem', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <strong>{req.category}</strong>
                  <StatusBadge status={req.status} />
                </div>
                <p style={{ fontSize: '0.88rem', color: '#334155', marginBottom: '0.5rem' }}>{req.description}</p>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '0.5rem' }}>Raised on: {req.createdAt}</div>

                {/* If staff rejected the ticket, display a red notice; otherwise highlight completed progress steps */}
                {req.status === 'Rejected' ? (
                  <div style={{ fontSize: '0.8rem', color: '#991b1b', fontWeight: 600 }}>Status: Rejected by Operations</div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.78rem' }}>
                    {timelineSteps.map((step) => {
                      // Highlight every step up to and including the ticket's current status
                      const active = timelineSteps.indexOf(step) <= timelineSteps.indexOf(req.status);
                      return (
                        <span
                          key={step}
                          style={{
                            padding: '0.15rem 0.5rem',
                            borderRadius: '4px',
                            background: active ? '#dbeafe' : '#f1f5f9',
                            color: active ? '#1e40af' : '#94a3b8',
                            fontWeight: active ? 600 : 400,
                          }}
                        >
                          {step}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}