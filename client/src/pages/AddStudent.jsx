import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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
      <Link to="/students" className="back-link">
        <ArrowLeft size={16} /> All students
      </Link>
      <div className="page-header">
        <h2>Add student</h2>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <StudentForm onSubmit={handleSubmit} submitText="Add student" saving={saving} />
    </div>
  );
}

export default AddStudent;
