import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function ServiceRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [category, setCategory] = useState('Cheque Book');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  useEffect(() => {
    loadRequests();
  }, [user.customerId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    if (description.trim().length < 10) {
      setFormError('Please provide at least 10 characters describing your request.');
      return;
    }

    try {
      await api.createServiceRequest({
        customerId: user.customerId,
        customerName: user.name,
        category,
        description: description.trim(),
        status: 'New',
        createdAt: new Date().toISOString().split('T')[0],
      });
      setDescription('');
      setSuccessMsg('Service request submitted successfully.');
      loadRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  const timelineSteps = ['New', 'In Review', 'Resolved'];

  return (
    <Layout>
      <div className="page-header">
        <h1>Customer Service Requests</h1>
        <p>Raise new banking service tickets and monitor resolution status.</p>
      </div>

      <ErrorBanner message={error} />
      {successMsg && <div className="alert-success">{successMsg}</div>}

      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Raise New Request</h2>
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
              {formError && <div className="error-text">{formError}</div>}
            </div>

            <button type="submit" className="btn btn-primary">Submit Request</button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>My Request History & Timeline</h2>
          {loading ? (
            <LoadingSpinner />
          ) : requests.length === 0 ? (
            <p style={{ color: '#64748b' }}>No requests raised yet.</p>
          ) : (
            requests.map((req) => (
              <div key={req.id} style={{ padding: '0.9rem', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <strong>{req.category}</strong>
                  <StatusBadge status={req.status} />
                </div>
                <p style={{ fontSize: '0.88rem', color: '#334155', marginBottom: '0.5rem' }}>{req.description}</p>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '0.5rem' }}>Raised on: {req.createdAt}</div>

                {req.status === 'Rejected' ? (
                  <div style={{ fontSize: '0.8rem', color: '#991b1b', fontWeight: 600 }}>Status: Rejected by Operations</div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.78rem' }}>
                    {timelineSteps.map((step) => {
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