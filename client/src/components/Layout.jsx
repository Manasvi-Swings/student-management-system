import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import CommandPalette from './CommandPalette';

// layout for the logged in pages: sidebar on the left, top bar and page on the right
function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const { pathname } = useLocation();

  // a new page starts at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Ctrl + K (or Cmd + K on Mac) opens the quick search from any page
  useEffect(() => {
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={closeMenu} />
      <div className="main">
        <Topbar onMenuClick={() => setMenuOpen(true)} onSearchClick={() => setPaletteOpen(true)} />
        <main className="container">
          {/* the key makes the page fade in again when the address changes */}
          <div className="page" key={pathname}>
            <Outlet />
          </div>
        </main>
      </div>
      {paletteOpen && <CommandPalette onClose={closePalette} />}
    </div>
  );
}

export default Layout;
