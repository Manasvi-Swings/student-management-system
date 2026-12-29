import { useEffect, useState } from 'react';
import api from '../api/axios';
import StudentTable from '../components/StudentTable';

function Students() {
  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/students')
      .then(res => {
        setStudents(res.data.students);
        setTotal(res.data.total);
      })
      .catch(err => setError(err.response?.data?.message || 'Could not load students'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h2>
          Students <span className="count">({total})</span>
        </h2>
      </div>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="loading">Loading students...</p>
      ) : (
        <StudentTable students={students} />
      )}
    </div>
  );
}

export default Students;
