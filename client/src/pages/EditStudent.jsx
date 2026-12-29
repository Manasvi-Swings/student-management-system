import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import StudentForm from '../components/StudentForm';
import useTitle from '../hooks/useTitle';

function EditStudent() {
  useTitle('Edit Student');
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/students/${id}`)
      .then(res => setStudent(res.data))
      .catch(err => setError(err.response?.data?.message || 'Could not load the student'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async data => {
    setError('');
    setSaving(true);

    try {
      await api.put(`/students/${id}`, data);
      navigate('/students', { state: { message: 'Student updated successfully' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update the student');
      setSaving(false);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="form-page">
      <Link to={student ? `/students/${id}` : '/students'} className="back-link">
        <ArrowLeft size={16} /> {student ? student.name : 'All students'}
      </Link>
      <div className="page-header">
        <h2>Edit student</h2>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      {student && (
        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
          submitText="Save changes"
          saving={saving}
        />
      )}
    </div>
  );
}

export default EditStudent;
