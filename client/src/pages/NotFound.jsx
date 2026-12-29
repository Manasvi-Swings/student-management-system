import { Link } from 'react-router-dom';
import useTitle from '../hooks/useTitle';

function NotFound() {
  useTitle('Page Not Found');
  return (
    <div className="card not-found">
      <h2>404</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Go to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;
