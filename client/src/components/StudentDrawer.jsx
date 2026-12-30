import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, Mail, MapPin, Pencil, Phone, Trash2, User, X } from 'lucide-react';
import Avatar from './Avatar';
import CourseChip from './CourseChip';
import SemesterTrack from './SemesterTrack';
import { getCourseColor } from '../utils/courseColors';

const formatDate = date =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// panel that slides in from the right to show a student without leaving the list
function StudentDrawer({ student, onClose, onDelete }) {
  const closeRef = useRef(null);

  // focus the close button, close with Esc, and give focus back when it closes
  useEffect(() => {
    const lastFocused = document.activeElement;
    closeRef.current.focus();

    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      lastFocused?.focus();
    };
  }, [onClose]);

  const details = [
    { icon: <Mail size={16} />, label: 'Email', value: <a href={`mailto:${student.email}`}>{student.email}</a> },
    { icon: <Phone size={16} />, label: 'Phone', value: student.phone || 'Not added' },
    { icon: <User size={16} />, label: 'Gender', value: student.gender },
    { icon: <MapPin size={16} />, label: 'City', value: student.city || 'Not added' },
    { icon: <CalendarPlus size={16} />, label: 'Added on', value: formatDate(student.createdAt) }
  ];

  return (
    <div
      className="drawer-backdrop"
      onMouseDown={e => {
        e.preventDefault();
        onClose();
      }}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        style={{ '--c': getCourseColor(student.course) }}
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="drawer-top">
          <span>Quick view</span>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close quick view">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-hero">
          <Avatar name={student.name} course={student.course} size={68} />
          <h3 id="drawer-title">{student.name}</h3>
          <p>{student.rollNo}</p>
          <CourseChip course={student.course} />
        </div>

        <div className="drawer-progress">
          <div>
            <strong>Semester {student.semester} of 8</strong>
            <span>Year {Math.ceil(student.semester / 2)}</span>
          </div>
          <SemesterTrack semester={student.semester} />
        </div>

        <dl className="drawer-details">
          {details.map(item => (
            <div key={item.label}>
              <dt>
                {item.icon}
                {item.label}
              </dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="drawer-actions">
          <Link to={`/students/${student._id}`} className="btn btn-primary">
            Open full profile
          </Link>
          <div className="drawer-actions-row">
            <Link to={`/students/${student._id}/edit`} className="btn btn-light">
              <Pencil size={16} /> Edit
            </Link>
            <button className="btn btn-danger-light" onClick={() => onDelete(student)}>
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default StudentDrawer;
