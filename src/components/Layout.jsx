import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div className="app-shell">
        <Sidebar />
        <main className="main-content">
          {children}
          <div className="disclaimer">
            <strong>Disclaimer:</strong> SmartBank is an educational BFSI prototype displaying fictional customer and financial data only.
          </div>
        </main>
      </div>
    </div>
  );
}