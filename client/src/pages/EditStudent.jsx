import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
      <div className="page-header">
        <h2>Edit Student</h2>
      </div>

      {error && <p className="error">{error}</p>}

      {student && (
        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
          submitText="Save Changes"
          saving={saving}
        />
      )}
    </div>
  );
}

export default EditStudent;
