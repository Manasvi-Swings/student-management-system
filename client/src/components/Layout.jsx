import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

// layout for the logged in pages: sidebar on the left, page content on the right
function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
