import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/students/stats')
      .then(res => setStats(res.data))
      .catch(err => setError(err.response?.data?.message || 'Could not load the dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="loading">Loading dashboard...</p>;
  if (error) return <p className="error">{error}</p>;

  const genderCount = gender => stats.byGender.find(g => g.gender === gender)?.count || 0;

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <Link to="/students/add" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Total Students</span>
          <h3>{stats.total}</h3>
        </div>
        <div className="stat-card">
          <span>Courses</span>
          <h3>{stats.byCourse.length}</h3>
        </div>
        <div className="stat-card">
          <span>Male</span>
          <h3>{genderCount('Male')}</h3>
        </div>
        <div className="stat-card">
          <span>Female</span>
          <h3>{genderCount('Female')}</h3>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
