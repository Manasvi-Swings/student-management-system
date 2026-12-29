import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import useTitle from '../hooks/useTitle';

function NotFound() {
  useTitle('Page Not Found');

  return (
    <div className="not-found-page">
      <div className="not-found">
        <span className="not-found-code">404</span>
        <h2>Page not found</h2>
        <p>The address may be wrong, or the page was removed.</p>
        <Link to="/" className="btn btn-primary">
          <Home size={18} /> Go to home page
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
