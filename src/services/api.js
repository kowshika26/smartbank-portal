const BASE_URL = 'http://localhost:3001';

async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  getUserByEmail: (email) => request(`/users?email=${encodeURIComponent(email)}`),
  getAccounts: (customerId) => request(`/accounts?customerId=${customerId}`),
  getTransactions: () => request('/transactions'),
  getServiceRequests: (customerId) => request(`/serviceRequests?customerId=${customerId}`),
  getAllServiceRequests: () => request('/serviceRequests'),
  createServiceRequest: (newRequest) =>
    request('/serviceRequests', {
      method: 'POST',
      body: JSON.stringify(newRequest),
    }),
  saveLoanApplication: (loanData) =>
    request('/loanApplications', {
      method: 'POST',
      body: JSON.stringify(loanData),
    }),
  updateRequestStatus: (id, status) =>
    request(`/serviceRequests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};