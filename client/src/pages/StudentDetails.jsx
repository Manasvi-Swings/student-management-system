import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarPlus, Clock, Mail, MapPin, Pencil, Phone, Trash2, User } from 'lucide-react';
import api from '../api/axios';
import Avatar from '../components/Avatar';
import CourseChip from '../components/CourseChip';
import ConfirmDialog from '../components/ConfirmDialog';
import { getCourseColor } from '../utils/courseColors';
import useTitle from '../hooks/useTitle';

const formatDate = date =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function StudentDetails() {
  useTitle('Student Details');
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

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

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="form-page">
      <Link to="/students" className="back-link">
        <ArrowLeft size={16} /> All students
      </Link>

      {error && <p className="error" role="alert">{error}</p>}

      {student && (
        <div className="card profile-card" style={{ borderTopColor: getCourseColor(student.course).bar }}>
          <div className="profile-top">
            <Avatar name={student.name} course={student.course} size={72} />
            <div className="profile-name">
              <h2 className="student-name">{student.name}</h2>
              <div className="profile-meta">
                <span className="roll-badge">{student.rollNo}</span>
                <CourseChip course={student.course} />
              </div>
            </div>
            <div className="profile-actions">
              <Link to={`/students/${student._id}/edit`} className="btn btn-light">
                <Pencil size={16} /> Edit
              </Link>
              <button className="btn btn-danger-light" onClick={() => setShowConfirm(true)}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>

          <div className="semester-progress">
            <h3>Semester progress</h3>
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
          </div>

          <dl className="info-grid">
            <div>
              <dt><Mail size={15} /> Email</dt>
              <dd><a href={`mailto:${student.email}`}>{student.email}</a></dd>
            </div>
            <div>
              <dt><Phone size={15} /> Phone</dt>
              <dd>{student.phone || 'Not added'}</dd>
            </div>
            <div>
              <dt><User size={15} /> Gender</dt>
              <dd>{student.gender || 'Not added'}</dd>
            </div>
            <div>
              <dt><MapPin size={15} /> City</dt>
              <dd>{student.city || 'Not added'}</dd>
            </div>
            <div>
              <dt><CalendarPlus size={15} /> Added on</dt>
              <dd>{formatDate(student.createdAt)}</dd>
            </div>
            <div>
              <dt><Clock size={15} /> Last updated</dt>
              <dd>{formatDate(student.updatedAt)}</dd>
            </div>
          </dl>
        </div>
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
