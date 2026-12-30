import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu } from 'lucide-react';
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

function Topbar({ onMenuClick }) {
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
        <ThemeToggle />
        <ProfileMenu />
      </div>
    </header>
  );
}

export default Topbar;
