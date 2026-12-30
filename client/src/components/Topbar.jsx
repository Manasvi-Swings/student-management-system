import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Search } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import ProfileMenu from './ProfileMenu';

// breadcrumb for the current page
const getCrumbs = path => {
  if (path === '/dashboard') return [{ label: 'Dashboard' }];
  if (path === '/students') return [{ label: 'Students' }];
  if (path === '/students/add') return [{ label: 'Students', to: '/students' }, { label: 'Add student' }];
  if (path.endsWith('/edit')) return [{ label: 'Students', to: '/students' }, { label: 'Edit student' }];
  if (path.startsWith('/students/')) return [{ label: 'Students', to: '/students' }, { label: 'Student details' }];
  if (path === '/settings') return [{ label: 'Settings' }];
  return [];
};

// shows ⌘ on Mac and Ctrl on other computers
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function Topbar({ onMenuClick, onSearchClick }) {
  const location = useLocation();
  const crumbs = getCrumbs(location.pathname);

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenuClick} aria-label="Open menu">
        <Menu size={22} />
      </button>

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((crumb, i) => (
            <li key={crumb.label}>
              {i > 0 && <ChevronRight size={15} aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to}>{crumb.label}</Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="topbar-actions">
        <button className="search-trigger" onClick={onSearchClick} aria-label="Search students">
          <Search size={17} />
          <span className="search-trigger-text">Search students...</span>
          <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
        </button>
        <ThemeToggle />
        <ProfileMenu />
      </div>
    </header>
  );
}

export default Topbar;
