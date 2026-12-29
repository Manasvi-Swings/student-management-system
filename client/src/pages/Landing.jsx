import { Link } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import SemesterTrack from '../components/SemesterTrack';
import useTitle from '../hooks/useTitle';
import dashboardShot from '../assets/screens/dashboard.png';

function Landing() {
  useTitle('Home');
  const { admin } = useAuth();

  // logged in admins go straight to the dashboard
  const mainButton = admin ? (
    <Link to="/dashboard" className="btn btn-primary btn-large">
      <LayoutDashboard size={18} /> Open dashboard
    </Link>
  ) : (
    <Link to="/login" className="btn btn-primary btn-large">
      <LogIn size={18} /> Log in
    </Link>
  );

  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-container nav-inner">
          <Link to="/" className="landing-brand">
            <span className="brand-icon">
              <GraduationCap size={20} />
            </span>
            Student Management
          </Link>
          <nav className="landing-links">
            <a href="#features">Features</a>
            {admin ? (
              <Link to="/dashboard" className="btn btn-primary">Open dashboard</Link>
            ) : (
              <Link to="/login" className="btn btn-primary">Log in</Link>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero landing-container">
          <div className="hero-text">
            <h1>Every student record in one place</h1>
            <p className="hero-intro">
              A simple admin panel for colleges. Add students, keep their details up to date
              and find anyone by name, roll number or course in seconds.
            </p>
            <div className="hero-actions">
              {mainButton}
              <a href="#features" className="btn btn-light btn-large">
                See what it does
              </a>
            </div>
            <p className="hero-note">Built with MongoDB, Express, React and Node.js</p>
          </div>

          <div className="hero-visual">
            <div className="browser-frame">
              <div className="browser-bar">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <img
                src={dashboardShot}
                alt="Dashboard with total students, course mix and students in each semester"
                width="1280"
                height="800"
              />
            </div>

            {/* small sample card that shows the semester track */}
            <div className="floating-card" aria-hidden="true">
              <Avatar name="Simran Kaur" course="B.Tech CSE" size={42} />
              <div>
                <strong>Simran Kaur</strong>
                <CourseChip course="B.Tech CSE" />
                <div className="sem-cell">
                  <SemesterTrack semester={7} />
                  <span className="sem-label">Sem 7</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Landing;
