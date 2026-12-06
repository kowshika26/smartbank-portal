export default function StatCard({ title, value, subtitle }) {
  return (
    <article className="card stat-card">
      <h2 className="stat-title">{title}</h2>
      <div className="stat-value">{value}</div>
      {subtitle && <p className="stat-note">{subtitle}</p>}
    </article>
  );
}