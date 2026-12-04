export default function LoadingSpinner({ message = 'Loading banking records...' }) {
  return <div className="spinner-box" role="status">{message}</div>;
}