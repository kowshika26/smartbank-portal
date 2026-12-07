/**
 * FILE PURPOSE:
 * Renders the "Previous" and "Next" page navigation bar underneath long tables
 * (such as the Transactions Ledger). If all items fit onto a single page, it
 * hides itself automatically so the screen stays uncluttered.
 */

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // Hide the pagination bar completely when there is only 1 page (or 0 items) to display
  if (totalPages <= 1) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
      {/* Left Side: Shows which page the user is currently viewing (e.g., "Page 1 of 2") */}
      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
        Page {currentPage} of {totalPages}
      </span>

      {/* Right Side: Previous and Next buttons to step backward or forward one page at a time */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          className="btn btn-secondary"
          // Disable "Previous" on the very first page so the user cannot go to page 0
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        <button
          className="btn btn-secondary"
          // Disable "Next" on the final page so the user cannot go past the last record
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}