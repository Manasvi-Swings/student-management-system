import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import useTitle from '../hooks/useTitle';

function NotFound() {
  useTitle('Page Not Found');
  const { admin } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found">
        {/* an empty id card: the record that could not be found */}
        <div className="lost-card" aria-hidden="true">
          <span className="lost-photo">?</span>
          <div className="lost-info">
            <span className="lost-line wide"></span>
            <span className="lost-line"></span>
            <span className="lost-roll">Roll no 404</span>
          </div>
        </div>

        <h1>Page not found</h1>
        <p>This address does not match any page. Check the link, or go back to a page you know.</p>

        <div className="not-found-actions">
          <button className="btn btn-light" onClick={() => navigate(-1)}>
            <ArrowLeft size={17} /> Go back
          </button>
          {admin ? (
            <Link to="/dashboard" className="btn btn-primary">
              <LayoutDashboard size={17} /> Open dashboard
            </Link>
          ) : (
            <Link to="/" className="btn btn-primary">
              <Home size={17} /> Go to home page
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotFound;
