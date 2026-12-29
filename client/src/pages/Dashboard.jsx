import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users } from 'lucide-react';
import api from '../api/axios';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import EmptyState from '../components/EmptyState';
import { getCourseColor } from '../utils/courseColors';
import useTitle from '../hooks/useTitle';

const formatDate = date =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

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

  // all 8 semesters, even the ones with no students
  const semesterCounts = [1, 2, 3, 4, 5, 6, 7, 8].map(s => ({
    semester: s,
    count: stats.bySemester.find(item => item.semester === s)?.count || 0
  }));
  const maxSemester = Math.max(...semesterCounts.map(s => s.count), 1);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p className="muted page-sub">Overview of all student records</p>
        </div>
        <Link to="/students/add" className="btn btn-primary">
          <Plus size={18} /> Add student
        </Link>
      </div>

      {stats.total === 0 ? (
        <EmptyState
          icon={<Users size={26} />}
          title="No students yet"
          text="Add students to see the numbers here."
          action={
            <Link to="/students/add" className="btn btn-primary">
              <Plus size={18} /> Add student
            </Link>
          }
        />
      ) : (
        <>
          <section className="card overview">
            <div className="overview-total">
              <span className="big-number">{stats.total}</span>
              <p>
                <strong>students</strong> in {stats.byCourse.length} courses
              </p>
              <ul className="gender-list">
                <li><b>{genderCount('Female')}</b> female</li>
                <li><b>{genderCount('Male')}</b> male</li>
                {genderCount('Other') > 0 && <li><b>{genderCount('Other')}</b> other</li>}
              </ul>
            </div>

            <div className="overview-courses">
              <h3>Course mix</h3>
              <div
                className="course-bar"
                role="img"
                aria-label={stats.byCourse.map(c => `${c.course} ${c.count}`).join(', ')}
              >
                {stats.byCourse.map(c => (
                  <span
                    key={c.course}
                    style={{ flexGrow: c.count, background: getCourseColor(c.course).bar }}
                  ></span>
                ))}
              </div>
              <ul className="course-legend">
                {stats.byCourse.map(c => (
                  <li key={c.course}>
                    <span className="legend-dot" style={{ background: getCourseColor(c.course).bar }}></span>
                    {c.course}
                    <b>{c.count}</b>
                    <span className="legend-percent">{Math.round((c.count / stats.total) * 100)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="dashboard-grid">
            <section className="card">
              <h3>Students by semester</h3>
              <div className="sem-chart">
                {semesterCounts.map(s => (
                  <div className="sem-col" key={s.semester}>
                    <span className="sem-count">{s.count}</span>
                    <div className="sem-bar-area">
                      <div className="sem-bar" style={{ height: `${(s.count / maxSemester) * 100}%` }}></div>
                    </div>
                    <span className="sem-name">Sem {s.semester}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="card-head">
                <h3>Recently added</h3>
                <Link to="/students" className="text-link">View all</Link>
              </div>
              <ul className="recent-list">
                {stats.recent.map(s => (
                  <li key={s._id}>
                    <Avatar name={s.name} course={s.course} size={34} />
                    <div className="recent-name">
                      <Link to={`/students/${s._id}`} className="name-link">{s.name}</Link>
                      <small>{s.rollNo}, added {formatDate(s.createdAt)}</small>
                    </div>
                    <CourseChip course={s.course} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
