/**
 * FILE PURPOSE:
 * Renders an individual summary card for a single SmartBank account (such as
 * a Savings or Current account). It displays the account type, an active/inactive
 * status badge, the masked account number, and the current balance formatted
 * in Indian Rupees.
 */

import StatusBadge from './StatusBadge';

export default function AccountCard({ account }) {
  return (
    <div className="card">
      {/* Top Row: Account type label on the left and color-coded status badge on the right */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <strong>{account.type} Account</strong>
        <StatusBadge status={account.status} />
      </div>

      {/* Middle Row: Unique SmartBank account number */}
      <div style={{ fontSize: '0.85rem', color: '#64748b' }}>A/C No: {account.accountNumber}</div>

      {/* Bottom Row: Current balance formatted with Indian comma grouping (e.g., ₹1,24,500) */}
      <div className="stat-value" style={{ marginTop: '0.75rem' }}>
        ₹{Number(account.balance).toLocaleString('en-IN')}
      </div>
    </div>
  );
}