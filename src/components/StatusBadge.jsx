/**
 * FILE PURPOSE:
 * Renders a small, color-coded pill badge used throughout the SmartBank portal
 * to visually highlight the status of an account, ticket, transaction, or loan
 * check (for example, green for "Active" or "Resolved", yellow for "In Review",
 * red for "Rejected" or "Debit", and blue for new or general statuses).
 */

export default function StatusBadge({ status }) {
  // Convert the incoming status text to lowercase so comparisons work regardless of capitalization
  const s = (status || '').toLowerCase();

  // Default to a neutral blue badge (used for "New" tickets or general labels)
  let variant = 'badge-blue';

  // Pick green for positive/completed states, yellow for in-progress states, and red for negative/outgoing states
  if (['active', 'resolved', 'eligible', 'credit'].includes(s)) variant = 'badge-green';
  else if (['in review', 'pending'].includes(s)) variant = 'badge-yellow';
  else if (['rejected', 'not eligible', 'debit'].includes(s)) variant = 'badge-red';

  // Render the pill badge with its matched color class and original status label
  return <span className={`badge ${variant}`}>{status}</span>;
}