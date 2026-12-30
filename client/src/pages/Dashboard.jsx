import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, GraduationCap, Minus, Plus, UserPlus, Users, VenusAndMars } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import EmptyState from '../components/EmptyState';
import ChartCard from '../components/charts/ChartCard';
import AdmissionsChart from '../components/charts/AdmissionsChart';
import SemesterChart from '../components/charts/SemesterChart';
import Sparkline from '../components/charts/Sparkline';
import RankedBars from '../components/charts/RankedBars';
import { getCourseColor } from '../utils/courseColors';
import useTitle from '../hooks/useTitle';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

// "today", "yesterday", "5 days ago" or the date if it is older
const timeAgo = date => {
  const days = Math.floor((Date.now() - new Date(date)) / (24 * 60 * 60 * 1000));
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const years = [1, 2, 3, 4];
const genders = ['Female', 'Male', 'Other'];

// grey boxes shown while the numbers are loading
function DashboardSkeleton() {
  return (
    <div className="dash-grid" aria-busy="true" aria-label="Loading dashboard">
      {[1, 2, 3, 4].map(i => (
        <div className="card kpi" key={i}>
          <span className="skeleton line short"></span>
          <span className="skeleton line big"></span>
          <span className="skeleton line"></span>
        </div>
      ))}
      <div className="card span-8 skeleton-card">
        <span className="skeleton line"></span>
        <span className="skeleton block"></span>
      </div>
      <div className="card span-4 skeleton-card">
        <span className="skeleton line"></span>
        <span className="skeleton block"></span>
      </div>
    </div>
  );
}

function Dashboard() {
  useTitle('Dashboard');
  const { admin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/students/stats')
      .then(res => setStats(res.data))
      .catch(err => setError(err.response?.data?.message || 'Could not load the dashboard'))
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const header = (
    <div className="page-header">
      <div>
        <h2>{getGreeting()}, {admin.name}</h2>
        <p className="muted page-sub">{today}</p>
      </div>
      <div className="header-actions">
        <Link to="/students" className="btn btn-light">View students</Link>
        <Link to="/students/add" className="btn btn-primary">
          <Plus size={18} /> Add student
        </Link>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div>
        {header}
        <DashboardSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        {header}
        <p className="error">{error}</p>
      </div>
    );
  }

  if (stats.total === 0) {
    return (
      <div>
        {header}
        <EmptyState
          icon={<Users size={26} />}
          title="No students yet"
          text="Add your first student to see the numbers and charts here."
          action={
            <Link to="/students/add" className="btn btn-primary">
              <Plus size={18} /> Add student
            </Link>
          }
        />
      </div>
    );
  }

  // all 8 semesters (even empty ones), with the year of study for the colour
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8].map(s => ({
    semester: s,
    year: Math.ceil(s / 2),
    count: stats.bySemester.find(item => item.semester === s)?.count || 0
  }));
  const most = Math.max(...semesters.map(s => s.count));
  const busiest = semesters.filter(s => s.count === most).map(s => s.semester);

  // this month compared with last month
  const months = stats.byMonth;
  const lastMonth = months[months.length - 2];
  const change = stats.addedThisMonth - lastMonth.count;
  const mostInMonth = Math.max(...months.map(m => m.count), 1);

  // total students at the end of each month, for the small line in the first card
  let runningTotal = stats.total - months.reduce((sum, m) => sum + m.count, 0);
  const growth = months.map(m => {
    runningTotal += m.count;
    return { month: m.month, total: runningTotal };
  });

  const genderCount = gender => stats.byGender.find(g => g.gender === gender)?.count || 0;
  const percent = count => Math.round((count / stats.total) * 100);

  return (
    <div>
      {header}

      <div className="dash-grid">
        <section className="kpi kpi-hero">
          <div className="kpi-top">
            <span className="kpi-icon"><Users size={18} /></span>
            Total students
          </div>
          <div className="kpi-hero-body">
            <div>
              <div className="kpi-value">{stats.total}</div>
              <p className="kpi-sub">in {stats.byCourse.length} courses</p>
            </div>
            <div className="kpi-spark" aria-hidden="true">
              <Sparkline data={growth} dataKey="total" />
            </div>
          </div>
        </section>

        <section className="card kpi">
          <div className="kpi-top">
            <span className="kpi-icon"><UserPlus size={18} /></span>
            New this month
          </div>
          <div className="kpi-row">
            <div className="kpi-value">{stats.addedThisMonth}</div>
            {/* last 6 months, this month in the main colour */}
            <div className="mini-bars" aria-hidden="true">
              {months.map((m, i) => (
                <span
                  key={m.month}
                  className={i === months.length - 1 ? 'current' : ''}
                  style={{ height: `${Math.max((m.count / mostInMonth) * 100, 6)}%` }}
                ></span>
              ))}
            </div>
          </div>
          <p className="kpi-sub">
            <span className={`delta ${change > 0 ? 'up' : change < 0 ? 'down' : 'flat'}`}>
              {change > 0 && <ArrowUpRight size={14} />}
              {change < 0 && <ArrowDownRight size={14} />}
              {change === 0 && <Minus size={14} />}
              {change > 0 ? `+${change}` : change < 0 ? `−${-change}` : '0'}
            </span>
            vs {lastMonth.month}
          </p>
        </section>

        <section className="card kpi">
          <div className="kpi-top">
            <span className="kpi-icon"><GraduationCap size={18} /></span>
            Average semester
          </div>
          <div className="kpi-value">
            {stats.avgSemester.toFixed(1)}
            <small>of 8</small>
          </div>
          <span className="meter" aria-hidden="true">
            <span style={{ width: `${(stats.avgSemester / 8) * 100}%` }}></span>
          </span>
          <p className="kpi-sub">Most students in Sem {busiest.join(' and ')}</p>
        </section>

        <section className="card kpi kpi-split">
          <div className="kpi-top">
            <span className="kpi-icon"><VenusAndMars size={18} /></span>
            Gender split
          </div>
          <ul className="split-list">
            {genders.map(gender => (
              <li key={gender}>
                <span>{gender}</span>
                <span>
                  <b>{genderCount(gender)}</b> <small>{percent(genderCount(gender))}%</small>
                </span>
                <span className="meter thin" aria-hidden="true">
                  <span style={{ width: `${percent(genderCount(gender))}%` }}></span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <ChartCard
          className="span-8"
          title="New admissions"
          subtitle="Students added in each of the last 6 months"
          table={{
            columns: ['Month', 'Students'],
            rows: months.map(m => [`${m.month} ${m.year}`, m.count])
          }}
        >
          <AdmissionsChart data={months} />
        </ChartCard>

        <ChartCard className="span-4" title="Students by course" subtitle="Click a course to see its students">
          <RankedBars
            total={stats.total}
            items={stats.byCourse.map(c => ({
              name: c.course,
              count: c.count,
              color: getCourseColor(c.course),
              to: `/students?course=${encodeURIComponent(c.course)}`
            }))}
          />
        </ChartCard>

        <ChartCard
          className="span-4"
          title="Students by semester"
          subtitle="Shaded by year of study"
          table={{
            columns: ['Semester', 'Year', 'Students'],
            rows: semesters.map(s => [s.semester, s.year, s.count])
          }}
        >
          <ul className="chart-legend">
            {years.map(year => (
              <li key={year}>
                <i style={{ background: `var(--year-${year})` }}></i>
                Year {year}
              </li>
            ))}
          </ul>
          <SemesterChart data={semesters} />
        </ChartCard>

        <ChartCard className="span-4" title="Top cities" subtitle="Where most students come from">
          <RankedBars
            total={stats.total}
            items={stats.byCity.map(c => ({
              name: c.city,
              count: c.count,
              to: `/students?q=${encodeURIComponent(c.city)}`
            }))}
          />
        </ChartCard>

        <ChartCard
          className="span-4"
          title="Recently added"
          action={<Link to="/students" className="text-link">View all</Link>}
        >
          <ul className="recent-list">
            {stats.recent.map(s => (
              <li key={s._id}>
                <Avatar name={s.name} course={s.course} size={36} />
                <div className="recent-name">
                  <Link to={`/students/${s._id}`} className="name-link">{s.name}</Link>
                  <small>{s.rollNo}, {timeAgo(s.createdAt)}</small>
                </div>
                <CourseChip course={s.course} />
              </li>
            ))}
          </ul>
        </ChartCard>
      </div>
    </div>
  );
}

export default Dashboard;
