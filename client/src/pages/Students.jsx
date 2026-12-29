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
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState('');
  const [courses, setCourses] = useState([]);

  // course list for the filter dropdown
  useEffect(() => {
    api.get('/students/courses')
      .then(res => setCourses(res.data))
      .catch(() => setCourses([]));
  }, []);

  // wait until the user stops typing before searching
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    api.get('/students', { params: { search: debouncedSearch, course, semester } })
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

    // ignore old responses if the filters change again
    return () => {
      ignore = true;
    };
  }, [debouncedSearch, course, semester]);

  const clearFilters = () => {
    setSearch('');
    setCourse('');
    setSemester('');
  };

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

        <select value={course} onChange={e => setCourse(e.target.value)}>
          <option value="">All courses</option>
          {courses.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={semester} onChange={e => setSemester(e.target.value)}>
          <option value="">All semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>

        {(search || course || semester) && (
          <button className="btn btn-light" onClick={clearFilters}>
            Clear
          </button>
        )}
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
