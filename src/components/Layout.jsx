/**
 * FILE PURPOSE:
 * Provides the shared page frame ("shell") used across every logged-in screen
 * in the SmartBank portal. It keeps the top navigation bar (Navbar) and the
 * left-hand navigation menu (Sidebar) fixed in place while swapping out the
 * main page content ({children}) on the right as the user moves between pages.
 */

import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div>
      {/* Top Header Bar: Displays the SmartBank logo, active user name, and Logout button */}
      <Navbar />

      {/* Two-Column Application Shell: Sidebar menu on the left, active screen content on the right */}
      <div className="app-shell">
        <Sidebar />

        {/* Main Content Area: Renders whichever page component is wrapped inside <Layout> */}
        <main className="main-content">
          {children}
          <div className="disclaimer">
            
          </div>
        </main>
      </div>
    </div>
  );
}