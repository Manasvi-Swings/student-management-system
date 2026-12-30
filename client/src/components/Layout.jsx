import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

// layout for the logged in pages: sidebar on the left, top bar and page on the right
function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={closeMenu} />
      <div className="main">
        <Topbar onMenuClick={() => setMenuOpen(true)} />
        <main className="container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
