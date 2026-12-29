import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';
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
      <div className="page-header">
        <h2>Student Details</h2>
        <Link to="/students" className="btn btn-light">
          Back
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      {student && (
        <div className="card">
          <h3 className="student-name">{student.name}</h3>
          <p className="muted">{student.rollNo}</p>

          <div className="details-grid">
            <div>
              <span>Email</span>
              <p>{student.email}</p>
            </div>
            <div>
              <span>Phone</span>
              <p>{student.phone || '-'}</p>
            </div>
            <div>
              <span>Course</span>
              <p>{student.course}</p>
            </div>
            <div>
              <span>Semester</span>
              <p>{student.semester}</p>
            </div>
            <div>
              <span>Gender</span>
              <p>{student.gender || '-'}</p>
            </div>
            <div>
              <span>City</span>
              <p>{student.city || '-'}</p>
            </div>
            <div>
              <span>Added on</span>
              <p>{formatDate(student.createdAt)}</p>
            </div>
            <div>
              <span>Last updated</span>
              <p>{formatDate(student.updatedAt)}</p>
            </div>
          </div>

          <div className="form-actions">
            <Link to={`/students/${student._id}/edit`} className="btn btn-primary">
              Edit
            </Link>
            <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>
              Delete
            </button>
          </div>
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
