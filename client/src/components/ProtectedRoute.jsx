import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// shows the page only if admin is logged in, otherwise sends to login
function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();

  if (loading) return <p className="loading">Loading...</p>;
  if (!admin) return <Navigate to="/login" replace />;

  return children;
}

export default ProtectedRoute;
