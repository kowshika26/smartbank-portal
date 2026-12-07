/**
 * FILE PURPOSE:
 * This file acts as a "pretend" backend server inside the user's browser.
 * Instead of sending banking data over the internet to a real database,
 * it saves and loads accounts, transactions, loans, and support tickets
 * using the browser's built-in storage (localStorage).
 */

import initialDb from '../../db.json';

// The unique label used to store all SmartBank data inside the browser
const STORAGE_KEY = 'smartbank_db_v1';

// Loads the saved banking data from the browser, or loads starter sample data on the first visit
function getDb() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const db = saved ? JSON.parse(saved) : structuredClone(initialDb);

  // Make sure a list exists to store loan eligibility checks
  if (!db.loanApplications) {
    db.loanApplications = [];
  }

  // Save the starter sample data to the browser if nothing was saved yet
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }
  return db;
}

// Saves any updated banking data back into the browser so changes survive page refreshes
function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

// Simulates talking to a real server (supports reading, creating, updating, and deleting records)
async function request(endpoint, options = {}) {
  // Pause briefly (150ms) so loading spinners behave just like a real internet connection
  await new Promise((resolve) => setTimeout(resolve, 150));

  const db = getDb();
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : null;

  // Break the URL path into parts (for example: "/serviceRequests/sr1" -> collection "serviceRequests", id "sr1")
  const [rawPath, queryString] = endpoint.split('?');
  const segments = rawPath.split('/').filter(Boolean);
  const collectionName = segments[0];
  const itemId = segments[1];

  // Stop and report an error if the requested data category does not exist
  if (!db[collectionName]) {
    throw new Error(`API Error: 404 Collection "${collectionName}" not found`);
  }

  let items = db[collectionName];

  // GET: Read and return records (either one specific item by ID, or a filtered list)
  if (method === 'GET') {
    if (itemId) {
      const found = items.find((item) => String(item.id) === String(itemId));
      if (!found) throw new Error('API Error: 404 Not Found');
      return found;
    }

    // Filter results if search parameters were passed in the URL (e.g., ?customerId=u1)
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

  // POST: Create a brand-new record with a unique timestamp ID and save it
  if (method === 'POST') {
    const newItem = {
      id: `${collectionName.slice(0, 2)}${Date.now()}`,
      ...body,
    };
    db[collectionName].push(newItem);
    saveDb(db);
    return newItem;
  }

  // PATCH / PUT: Find an existing record by ID and update its fields (such as ticket status)
  if (method === 'PATCH' || method === 'PUT') {
    const index = items.findIndex((item) => String(item.id) === String(itemId));
    if (index === -1) throw new Error('API Error: 404 Not Found');
    db[collectionName][index] =
      method === 'PATCH' ? { ...items[index], ...body } : { id: itemId, ...body };
    saveDb(db);
    return db[collectionName][index];
  }

  // DELETE: Remove a specific record by ID
  if (method === 'DELETE') {
    const index = items.findIndex((item) => String(item.id) === String(itemId));
    if (index === -1) throw new Error('API Error: 404 Not Found');
    const [deleted] = db[collectionName].splice(index, 1);
    saveDb(db);
    return deleted;
  }

  throw new Error(`API Error: 405 Unsupported method ${method}`);
}

// Clean, easy-to-read functions that the screens call to fetch or save banking data
export const api = {
  // Look up a customer or staff member during login using their email address
  getUserByEmail: (email) => request(`/users?email=${encodeURIComponent(email)}`),

  // Fetch all bank accounts belonging to a specific customer
  getAccounts: (customerId) => request(`/accounts?customerId=${customerId}`),

  // Fetch the list of recent deposits and withdrawals
  getTransactions: () => request('/transactions'),

  // Fetch support tickets raised by one logged-in customer
  getServiceRequests: (customerId) => request(`/serviceRequests?customerId=${customerId}`),

  // Fetch every customer's support tickets for the Staff Operations Console
  getAllServiceRequests: () => request('/serviceRequests'),

  // Submit a new customer support ticket (e.g., Cheque Book or Card Issue)
  createServiceRequest: (newRequest) =>
    request('/serviceRequests', {
      method: 'POST',
      body: JSON.stringify(newRequest),
    }),

  // Update details on an existing support ticket
  updateServiceRequest: (id, updates) =>
    request(`/serviceRequests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),

  // Change a ticket's status (New -> In Review -> Resolved) from the Staff Console
  updateRequestStatus: (id, status) =>
    request(`/serviceRequests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(typeof status === 'string' ? { status } : status),
    }),

  // Save a customer's loan eligibility check result
  saveLoanApplication: (application) =>
    request('/loanApplications', {
      method: 'POST',
      body: JSON.stringify(application),
    }),

  // Retrieve all saved loan eligibility checks
  getLoanApplications: () => request('/loanApplications'),
};