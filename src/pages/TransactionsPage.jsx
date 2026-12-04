import { useEffect, useState } from 'react';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const pageSize = 4;

  useEffect(() => {
    api.getTransactions()
      .then(setTransactions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = transactions.filter((tx) => {
    const matchesSearch = tx.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || tx.type === typeFilter;
    const matchesCategory = categoryFilter === 'All' || tx.category === categoryFilter;
    const matchesDate = !dateFilter || tx.date === dateFilter;
    return matchesSearch && matchesType && matchesCategory && matchesDate;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const downloadCSV = () => {
    const headers = ['Date,Description,Category,Type,Amount'];
    const rows = filtered.map((t) => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`);
    const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SmartBank_Mock_Statement.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>Transactions Ledger</h1>
          <p>Search, filter, and export your fictional account statement.</p>
        </div>
        <button className="btn btn-primary" onClick={downloadCSV} disabled={filtered.length === 0}>
          Download Mock Statement (CSV)
        </button>
      </div>

      <ErrorBanner message={error} />

      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="grid-3" style={{ marginBottom: 0 }}>
          <div>
            <label htmlFor="tx-search" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Search Keyword</label>
            <input
              id="tx-search"
              type="text"
              className="form-control"
              placeholder="e.g. Salary, Groceries..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            />
          </div>

          <div>
            <label htmlFor="tx-type" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Transaction Type</label>
            <select
              id="tx-type"
              className="form-control"
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="All">All Types</option>
              <option value="Credit">Credit</option>
              <option value="Debit">Debit</option>
            </select>
          </div>

          <div>
            <label htmlFor="tx-cat" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Category</label>
            <select
              id="tx-cat"
              className="form-control"
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="All">All Categories</option>
              <option value="Income">Income</option>
              <option value="Shopping">Shopping</option>
              <option value="Utilities">Utilities</option>
            </select>
          </div>

          <div>
            <label htmlFor="tx-date" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Filter by Date</label>
            <input
              id="tx-date"
              type="date"
              className="form-control"
              value={dateFilter}
              onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1); }}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="card">
          {paginated.length === 0 ? (
            <p style={{ color: '#64748b', textAlign: 'center', padding: '1.5rem' }}>
              No transactions match your current filters.
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((tx) => (
                    <tr key={tx.id}>
                      <td>{tx.date}</td>
                      <td>{tx.description}</td>
                      <td>{tx.category}</td>
                      <td><StatusBadge status={tx.type} /></td>
                      <td>₹{Number(tx.amount).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      )}
    </Layout>
  );
}