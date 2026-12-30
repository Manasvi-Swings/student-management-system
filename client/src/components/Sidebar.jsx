import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, LogOut, Menu, UserPlus, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

function Sidebar() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // "Students" stays active on the list, details and edit pages
  const onStudentPages =
    location.pathname.startsWith('/students') && location.pathname !== '/students/add';

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* top bar, only shown on small screens */}
      <header className="mobile-bar">
        <span className="brand-small">
          <GraduationCap size={20} /> Student Management
        </span>
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={22} />
        </button>
      </header>

      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <span className="brand-icon">
            <GraduationCap size={22} />
          </span>
          <div>
            <strong>Student Management</strong>
            <small>Admin panel</small>
          </div>
          <button className="icon-btn close-menu" onClick={closeMenu} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="side-nav">
          <NavLink to="/dashboard" onClick={closeMenu}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <Link
            to="/students"
            className={onStudentPages ? 'active' : ''}
            aria-current={onStudentPages ? 'page' : undefined}
            onClick={closeMenu}
          >
            <Users size={18} /> Students
          </Link>
          <NavLink to="/students/add" onClick={closeMenu}>
            <UserPlus size={18} /> Add student
          </NavLink>
        </nav>

        <div className="side-footer">
          <div className="admin-info">
            <span className="admin-avatar">{admin.name.charAt(0).toUpperCase()}</span>
            <div>
              <strong>{admin.name}</strong>
              <small>{admin.email}</small>
            </div>
          </div>
          <div className="side-footer-actions">
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} /> Logout
            </button>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {open && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
}

export default Sidebar;
