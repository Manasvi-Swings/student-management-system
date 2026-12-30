import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, GraduationCap, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getSession } from '../utils/session';
import useTitle from '../hooks/useTitle';

function Login() {
  useTitle('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log in, please try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-panel">
        {/* same gold label as on the sidebar */}
        <Link to="/" className="brand">
          <GraduationCap size={24} />
          <strong>Student Management</strong>
          <small>Register {getSession()}</small>
        </Link>

        <div className="login-panel-text">
          <h1>All your college's student records in one place</h1>
          <p>Add new students, update their details and find anyone by name, roll number or course.</p>
        </div>
      </section>

      <section className="login-side">
        <form className="login-card" onSubmit={handleSubmit}>
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Home page
          </Link>
          <h2>Log in</h2>
          <p className="muted">Use the admin email and password.</p>

          {error && <p className="error" role="alert">{error}</p>}

          <label htmlFor="email">Email</label>
          <div className="input-icon">
            <Mail size={18} />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="input-icon">
            <Lock size={18} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="show-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Login;
