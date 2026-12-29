import { useEffect, useState } from 'react';
import api from '../api/axios';
import StudentTable from '../components/StudentTable';

function Students() {
  const [students, setStudents] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // wait until the user stops typing before searching
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    api.get('/students', { params: { search: debouncedSearch } })
      .then(res => {
        if (ignore) return;
        setStudents(res.data.students);
        setTotal(res.data.total);
      })
      .catch(err => {
        if (!ignore) setError(err.response?.data?.message || 'Could not load students');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // ignore old responses if the search changes again
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  return (
    <div>
      <div className="page-header">
        <h2>
          Students <span className="count">({total})</span>
        </h2>
      </div>

      <div className="filters card">
        <input
          type="text"
          placeholder="Search by name, roll no or email"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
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
