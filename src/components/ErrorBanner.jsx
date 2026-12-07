/**
 * FILE PURPOSE:
 * Renders a reusable red alert banner whenever something goes wrong (such as
 * a failed login attempt or an error loading account data). When there is no
 * error message to show, it hides itself completely so it never takes up blank
 * space on the screen.
 */

export default function ErrorBanner({ message }) {
  // If no error message was passed in, render nothing at all
  if (!message) return null;

  // Otherwise, show a red warning box with role="alert" so screen readers announce it immediately
  return <div className="alert-error" role="alert">{message}</div>;
}