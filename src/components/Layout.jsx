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
            
          </div>
        </main>
      </div>
    </div>
  );
}