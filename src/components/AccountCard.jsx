import StatusBadge from './StatusBadge';

export default function AccountCard({ account }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <strong>{account.type} Account</strong>
        <StatusBadge status={account.status} />
      </div>
      <div style={{ fontSize: '0.85rem', color: '#64748b' }}>A/C No: {account.accountNumber}</div>
      <div className="stat-value" style={{ marginTop: '0.75rem' }}>
        ₹{Number(account.balance).toLocaleString('en-IN')}
      </div>
    </div>
  );
}