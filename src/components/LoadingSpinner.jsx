/**
 * FILE PURPOSE:
 * Renders a reusable status message box while the SmartBank portal is fetching
 * account, transaction, or ticket data. If a screen does not provide its own
 * custom text, it automatically displays "Loading banking records...".
 */

export default function LoadingSpinner({ message = 'Loading banking records...' }) {
  // Display the loading status box; role="status" lets screen readers announce updates politely
  return <div className="spinner-box" role="status">{message}</div>;
}