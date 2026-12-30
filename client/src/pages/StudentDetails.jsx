import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarPlus,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Printer,
  Trash2,
  User
} from 'lucide-react';
import api from '../api/axios';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import ConfirmDialog from '../components/ConfirmDialog';
import IdCard from '../components/IdCard';
import { getCourseColor } from '../utils/courseColors';
import useTitle from '../hooks/useTitle';

const formatDate = date =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  useTitle(student ? student.name : 'Student details');

  useEffect(() => {
    api.get(`/students/${id}`)
      .then(res => setStudent(res.data))
      .catch(err => setError(err.response?.data?.message || 'Could not load the student'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await api.delete(`/students/${id}`);
      navigate('/students', { state: { message: 'Student deleted' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the student');
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page" aria-busy="true">
        <div className="card profile-hero">
          <div className="profile-head">
            <span className="skeleton circle big"></span>
            <div>
              <span className="skeleton line wide"></span>
              <span className="skeleton line"></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const details = student
    ? [
        { icon: <Mail size={15} />, label: 'Email', value: <a href={`mailto:${student.email}`}>{student.email}</a> },
        {
          icon: <Phone size={15} />,
          label: 'Phone',
          value: student.phone ? <a href={`tel:${student.phone}`}>{student.phone}</a> : 'Not added'
        },
        { icon: <User size={15} />, label: 'Gender', value: student.gender || 'Not added' },
        { icon: <MapPin size={15} />, label: 'City', value: student.city || 'Not added' },
        { icon: <CalendarPlus size={15} />, label: 'Added on', value: formatDate(student.createdAt) },
        { icon: <Clock size={15} />, label: 'Last updated', value: formatDate(student.updatedAt) }
      ]
    : [];

  return (
    <div className="profile-page">
      <Link to="/students" className="back-link">
        <ArrowLeft size={16} /> All students
      </Link>

      {error && <p className="error" role="alert">{error}</p>}

      {student && (
        <>
          <section className="card profile-hero" style={{ '--c': getCourseColor(student.course) }}>
            <div className="profile-head">
              <Avatar name={student.name} course={student.course} size={88} />
              <div className="profile-title">
                <h2 className="student-name">{student.name}</h2>
                <div className="profile-meta">
                  <span className="roll-badge">{student.rollNo}</span>
                  <CourseChip course={student.course} />
                  <span className="meta-item">
                    <GraduationCap size={15} /> Semester {student.semester}
                  </span>
                  {student.city && (
                    <span className="meta-item">
                      <MapPin size={15} /> {student.city}
                    </span>
                  )}
                </div>
              </div>
              {/* like the stamp put on an admission form */}
              <span className="admit-stamp" aria-hidden="true">
                <strong>Admitted</strong>
                <small>{formatDate(student.createdAt)}</small>
              </span>
              <div className="profile-actions">
                <Link to={`/students/${student._id}/edit`} className="btn btn-light">
                  <Pencil size={16} /> Edit
                </Link>
                <button className="btn btn-danger-light" onClick={() => setShowConfirm(true)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </section>

          <div className="profile-grid">
            <div className="profile-main">
              <section className="card">
                <div className="section-head">
                  <h3>Semester progress</h3>
                  <span>{student.semester - 1} of 8 completed</span>
                </div>
                <ol className="timeline">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(s => {
                    let className = '';
                    if (s < student.semester) className = 'done';
                    if (s === student.semester) className = 'current';
                    return (
                      <li key={s} className={className} aria-current={s === student.semester ? 'step' : undefined}>
                        <span className="dot">{s}</span>
                        <span>{s === student.semester ? 'Now' : `Sem ${s}`}</span>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <section className="card">
                <div className="section-head">
                  <h3>Contact and details</h3>
                </div>
                <dl className="info-grid">
                  {details.map(item => (
                    <div key={item.label}>
                      <dt>
                        {item.icon} {item.label}
                      </dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            <section className="card profile-side">
              <div className="section-head">
                <h3>ID card</h3>
              </div>
              <IdCard
                name={student.name}
                rollNo={student.rollNo}
                course={student.course}
                semester={student.semester}
                city={student.city}
              />
              <button className="btn btn-light print-btn" onClick={() => window.print()}>
                <Printer size={16} /> Print ID card
              </button>
            </section>
          </div>

          {/* only this copy of the card is shown when printing */}
          {createPortal(
            <div className="print-sheet">
              <IdCard
                name={student.name}
                rollNo={student.rollNo}
                course={student.course}
                semester={student.semester}
                city={student.city}
              />
            </div>,
            document.body
          )}
        </>
      )}

      {showConfirm && (
        <ConfirmDialog
          title="Delete student?"
          message={`${student.name} (${student.rollNo}) will be removed permanently.`}
          confirmText="Delete student"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

export default StudentDetails;
