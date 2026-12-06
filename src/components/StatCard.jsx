export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      {subtitle && <p className="stat-note">{subtitle}</p>}
    </div>
  );
}