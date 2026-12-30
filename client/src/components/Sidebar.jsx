import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Settings, UserPlus, Users, X } from 'lucide-react';

function Sidebar({ open, onClose }) {
  const location = useLocation();

  // "Students" stays active on the list, details and edit pages
  const onStudentPages =
    location.pathname.startsWith('/students') && location.pathname !== '/students/add';

  // close the mobile menu with the Esc key
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <span className="brand-icon">
            <GraduationCap size={22} />
          </span>
          <div className="brand-text">
            <strong>Student Management</strong>
            <small>Admin panel</small>
          </div>
          <button className="icon-btn close-menu" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <p className="nav-label">Menu</p>
        <nav className="side-nav" aria-label="Main">
          <NavLink to="/dashboard" onClick={onClose}>
            <LayoutDashboard size={19} /> <span>Dashboard</span>
          </NavLink>
          <Link
            to="/students"
            className={onStudentPages ? 'active' : ''}
            aria-current={onStudentPages ? 'page' : undefined}
            onClick={onClose}
          >
            <Users size={19} /> <span>Students</span>
          </Link>
          <NavLink to="/students/add" onClick={onClose}>
            <UserPlus size={19} /> <span>Add student</span>
          </NavLink>
        </nav>

        <p className="nav-label">Account</p>
        <nav className="side-nav" aria-label="Account">
          <NavLink to="/settings" onClick={onClose}>
            <Settings size={19} /> <span>Settings</span>
          </NavLink>
        </nav>
      </aside>

      {open && <div className="overlay" onClick={onClose}></div>}
    </>
  );
}

export default Sidebar;
