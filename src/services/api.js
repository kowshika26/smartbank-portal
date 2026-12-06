import initialDb from '../../db.json';

const STORAGE_KEY = 'smartbank_db_v1';

function getDb() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const db = saved ? JSON.parse(saved) : structuredClone(initialDb);
  if (!db.loanApplications) {
    db.loanApplications = [];
  }
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }
  return db;
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

async function request(endpoint, options = {}) {
  // Simulate slight network latency
  await new Promise((resolve) => setTimeout(resolve, 150));

  const db = getDb();
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : null;

  const [rawPath, queryString] = endpoint.split('?');
  const segments = rawPath.split('/').filter(Boolean); // e.g., ['serviceRequests'] or ['serviceRequests', 'sr1']
  const collectionName = segments[0];
  const itemId = segments[1];

  if (!db[collectionName]) {
    throw new Error(`API Error: 404 Collection "${collectionName}" not found`);
  }

  let items = db[collectionName];

  if (method === 'GET') {
    if (itemId) {
      const found = items.find((item) => String(item.id) === String(itemId));
      if (!found) throw new Error('API Error: 404 Not Found');
      return found;
    }

    if (queryString) {
      const params = new URLSearchParams(queryString);
      items = items.filter((item) => {
        for (const [key, value] of params.entries()) {
          if (String(item[key]) !== String(value)) return false;
        }
        return true;
      });
    }
    return items;
  }

  if (method === 'POST') {
    const newItem = {
      id: `${collectionName.slice(0, 2)}${Date.now()}`,
      ...body,
    };
    db[collectionName].push(newItem);
    saveDb(db);
    return newItem;
  }

  if (method === 'PATCH' || method === 'PUT') {
    const index = items.findIndex((item) => String(item.id) === String(itemId));
    if (index === -1) throw new Error('API Error: 404 Not Found');
    db[collectionName][index] =
      method === 'PATCH' ? { ...items[index], ...body } : { id: itemId, ...body };
    saveDb(db);
    return db[collectionName][index];
  }

  if (method === 'DELETE') {
    const index = items.findIndex((item) => String(item.id) === String(itemId));
    if (index === -1) throw new Error('API Error: 404 Not Found');
    const [deleted] = db[collectionName].splice(index, 1);
    saveDb(db);
    return deleted;
  }

  throw new Error(`API Error: 405 Unsupported method ${method}`);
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
  updateServiceRequest: (id, updates) =>
    request(`/serviceRequests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),
  updateRequestStatus: (id, status) =>
    request(`/serviceRequests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(typeof status === 'string' ? { status } : status),
    }),
  saveLoanApplication: (application) =>
    request('/loanApplications', {
      method: 'POST',
      body: JSON.stringify(application),
    }),
  getLoanApplications: () => request('/loanApplications'),
};