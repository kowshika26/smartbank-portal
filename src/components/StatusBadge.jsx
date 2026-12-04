export default function StatusBadge({ status }) {
  const s = (status || '').toLowerCase();
  let variant = 'badge-blue';

  if (['active', 'resolved', 'eligible', 'credit'].includes(s)) variant = 'badge-green';
  else if (['in review', 'pending'].includes(s)) variant = 'badge-yellow';
  else if (['rejected', 'not eligible', 'debit'].includes(s)) variant = 'badge-red';

  return <span className={`badge ${variant}`}>{status}</span>;
}