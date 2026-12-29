import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import StudentForm from '../components/StudentForm';
import useTitle from '../hooks/useTitle';

function AddStudent() {
  useTitle('Add Student');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async data => {
    setError('');
    setSaving(true);

    try {
      await api.post('/students', data);
      navigate('/students', { state: { message: 'Student added successfully' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add the student');
      setSaving(false);
    }
  };

  return (
    <div className="form-page">
      <div className="page-header">
        <h2>Add Student</h2>
      </div>

      {error && <p className="error">{error}</p>}

      <StudentForm onSubmit={handleSubmit} submitText="Add Student" saving={saving} />
    </div>
  );
}

export default AddStudent;
