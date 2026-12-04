export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      {subtitle && <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.25rem' }}>{subtitle}</p>}
    </div>
  );
}