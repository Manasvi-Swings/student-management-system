import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { admin } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <span className="logo">Student Management</span>
        {admin && (
          <div className="nav-links">
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/students">Students</NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
