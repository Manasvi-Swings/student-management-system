import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function ProfileMenu() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // close when clicking outside or pressing Esc
  useEffect(() => {
    if (!open) return;
    const onClick = e => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        className="profile-btn"
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="profile-avatar">{admin.name.charAt(0).toUpperCase()}</span>
        <span className="profile-btn-label">{admin.name}</span>
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="menu" role="menu">
          <div className="menu-head">
            <strong>{admin.name}</strong>
            <small>{admin.email}</small>
          </div>
          <Link to="/settings" className="menu-item" role="menuitem" onClick={() => setOpen(false)}>
            <Settings size={16} /> Settings
          </Link>
          <button className="menu-item danger" role="menuitem" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
