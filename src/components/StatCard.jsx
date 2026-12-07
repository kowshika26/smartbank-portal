/**
 * FILE PURPOSE:
 * Renders a reusable Key Performance Indicator (KPI) summary card used across
 * the Customer Dashboard and Staff Console (for example, showing "Open service
 * requests" or "Pre-approved offer"). It displays a title, a bold main figure,
 * and an optional helper note underneath.
 */

export default function StatCard({ title, value, subtitle }) {
  return (
    <article className="card stat-card">
      {/* Top Label: Describes what metric this card is measuring */}
      <h2 className="stat-title">{title}</h2>

      {/* Main Metric: Displays the primary number or Rupee figure prominently */}
      <div className="stat-value">{value}</div>

      {/* Optional Footer Note: Only renders if a subtitle string was passed in */}
      {subtitle && <p className="stat-note">{subtitle}</p>}
    </article>
  );
}