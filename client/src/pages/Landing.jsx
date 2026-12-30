import { Link } from 'react-router-dom';
import { Check, ClipboardCheck, Command, GraduationCap, LayoutDashboard, LogIn, Search, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import SemesterTrack from '../components/SemesterTrack';
import ThemeToggle from '../components/ThemeToggle';
import useTitle from '../hooks/useTitle';
import dashboardShot from '../assets/screens/dashboard.png';
import studentsShot from '../assets/screens/feature-students.png';
import formShot from '../assets/screens/feature-form.png';
import detailsShot from '../assets/screens/feature-details.png';
import searchShot from '../assets/screens/feature-search.png';
import campusPhoto from '../assets/campus-students.jpg';

const features = [
  {
    icon: <Search size={20} />,
    title: 'Find any student in seconds',
    text: 'Search by name, roll number, email or city. Filter by course, semester and gender, and sort by any column.',
    points: [
      'Table view or card view',
      'Select many students and delete them together',
      'Download the list as a CSV file'
    ],
    image: studentsShot,
    width: 1024,
    height: 760,
    alt: 'Students list with search, filters, sortable columns and course chips'
  },
  {
    icon: <ClipboardCheck size={20} />,
    title: 'Add students without mistakes',
    text: 'The form checks every field before saving, so a wrong email, a short name or a repeated roll number never gets in.',
    points: [
      'Clear message under each field',
      'ID card preview that changes as you type',
      'Roll numbers are always unique'
    ],
    image: formShot,
    width: 1024,
    height: 820,
    alt: 'Add student form with a live ID card preview'
  },
  {
    icon: <UserRound size={20} />,
    title: "See each student's progress",
    text: 'Every student has a profile with contact details, a timeline of all eight semesters and an ID card.',
    points: [
      'Current semester marked on the timeline',
      'Print the student ID card',
      'Edit or delete from the same page'
    ],
    image: detailsShot,
    width: 1024,
    height: 760,
    alt: 'Student profile with semester timeline, contact details and ID card'
  },
  {
    icon: <Command size={20} />,
    title: 'Quick search, in light or dark',
    text: 'Press Ctrl + K on any page to jump to a student or an action. Use light or dark mode, or follow your computer.',
    points: [
      'Search students from any page',
      'Dark mode for late hours',
      'Works on phones and tablets'
    ],
    image: searchShot,
    width: 1024,
    height: 620,
    alt: 'Quick search box in dark mode showing matching students'
  }
];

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
            <ThemeToggle />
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
                alt="Dashboard with stat cards, a chart of new admissions and students by course"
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

        <section id="features" className="features landing-container">
          <h2 className="section-title">What you can do</h2>
          <p className="section-intro">The main jobs of the college office, on one screen.</p>

          {features.map((feature, i) => (
            <div className={i % 2 === 1 ? 'feature reverse' : 'feature'} key={feature.title}>
              <div className="feature-text">
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <ul>
                  {feature.points.map(point => (
                    <li key={point}>
                      <Check size={16} /> {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="feature-image">
                <img
                  src={feature.image}
                  alt={feature.alt}
                  loading="lazy"
                  width={feature.width}
                  height={feature.height}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="photo-band">
          <img
            src={campusPhoto}
            alt="Students sitting together on a college campus"
            loading="lazy"
            width="1400"
            height="933"
          />
          <div className="photo-band-content landing-container">
            <h2>Less paperwork for the college office</h2>
            <p>
              Keep student records on one screen instead of registers and spreadsheets,
              and let the dashboard do the counting.
            </p>
            {mainButton}
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-inner">
          <div>
            <Link to="/" className="landing-brand">
              <span className="brand-icon">
                <GraduationCap size={20} />
              </span>
              Student Management
            </Link>
            <p>A MERN stack project to manage college student records.</p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/Manasvi-Swings/student-management-system" target="_blank" rel="noreferrer">
              Source code on GitHub
            </a>
            <a href="https://www.pexels.com" target="_blank" rel="noreferrer">
              Photos from Pexels
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
