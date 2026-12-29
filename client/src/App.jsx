import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Login from './pages/Login';

function App() {
  const { admin, loading } = useAuth();

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route
            path="/login"
            element={!loading && admin ? <Navigate to="/" replace /> : <Login />}
          />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
