import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import useTitle from '../hooks/useTitle';

function Dashboard() {
  useTitle('Dashboard');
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

  // bar width is based on the biggest count
  const maxCourse = Math.max(...stats.byCourse.map(c => c.count), 1);
  const maxSemester = Math.max(...stats.bySemester.map(s => s.count), 1);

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

      {stats.total === 0 ? (
        <p className="card empty">
          No students yet. <Link to="/students/add">Add the first student</Link>
        </p>
      ) : (
        <div className="dashboard-grid">
          <div className="card">
            <h3>Students by Course</h3>
            {stats.byCourse.map(c => (
              <div className="bar-row" key={c.course}>
                <span className="bar-label">{c.course}</span>
                <div className="bar">
                  <div className="bar-fill" style={{ width: `${(c.count / maxCourse) * 100}%` }}></div>
                </div>
                <span className="bar-count">{c.count}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <h3>Students by Semester</h3>
            {stats.bySemester.map(s => (
              <div className="bar-row" key={s.semester}>
                <span className="bar-label">Semester {s.semester}</span>
                <div className="bar">
                  <div className="bar-fill green" style={{ width: `${(s.count / maxSemester) * 100}%` }}></div>
                </div>
                <span className="bar-count">{s.count}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <h3>Recently Added</h3>
            <ul className="recent-list">
              {stats.recent.map(s => (
                <li key={s._id}>
                  <Link to={`/students/${s._id}`} className="name-link">{s.name}</Link>
                  <span>{s.rollNo} - {s.course}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
