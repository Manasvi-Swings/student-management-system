import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Plus, Search, SearchX, Users, X } from 'lucide-react';
import api from '../api/axios';
import StudentTable from '../components/StudentTable';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import EmptyState from '../components/EmptyState';
import TableSkeleton from '../components/TableSkeleton';
import useTitle from '../hooks/useTitle';

const PAGE_SIZE = 10;

// value is "field-order", it is split before sending to the api
const sortOptions = [
  { value: 'createdAt-desc', label: 'Newest first' },
  { value: 'createdAt-asc', label: 'Oldest first' },
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'rollNo-asc', label: 'Roll No' },
  { value: 'semester-asc', label: 'Semester' }
];

function Students() {
  useTitle('Students');
  const [students, setStudents] = useState([]);
  // null until the first response comes
  const [total, setTotal] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // message sent from the add / edit / details page
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(location.state?.message || '');

  // remove the message from history so it does not show again on refresh
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  // hide the message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState('');
  const [sort, setSort] = useState('createdAt-desc');
  const [courses, setCourses] = useState([]);

  // course list for the filter dropdown
  useEffect(() => {
    api.get('/students/courses')
      .then(res => setCourses(res.data))
      .catch(() => setCourses([]));
  }, []);

  // wait until the user stops typing before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      const value = search.trim();
      if (value !== debouncedSearch) {
        setDebouncedSearch(value);
        setPage(1);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [search, debouncedSearch]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    const [sortBy, order] = sort.split('-');
    const params = { search: debouncedSearch, course, semester, sortBy, order, page, limit: PAGE_SIZE };

    api.get('/students', { params })
      .then(res => {
        if (ignore) return;
        setStudents(res.data.students);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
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
  }, [debouncedSearch, course, semester, sort, page, reload]);

  const confirmDelete = async () => {
    setDeleting(true);

    try {
      await api.delete(`/students/${toDelete._id}`);
      setMessage('Student deleted');
      // if the last student of a page is deleted, go to the previous page
      if (students.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setReload(r => r + 1);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the student');
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  const hasFilters = Boolean(search || course || semester);

  const clearFilters = () => {
    setSearch('');
    setCourse('');
    setSemester('');
    setPage(1);
  };

  return (
    <div>
      <div className="page-header">
        <h2>
          Students {total !== null && <span className="count">({total})</span>}
        </h2>
        <Link to="/students/add" className="btn btn-primary">
          <Plus size={18} /> Add student
        </Link>
      </div>

      <div className="filters card">
        <div className="input-icon search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search by name, roll no or email"
            aria-label="Search students"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          aria-label="Filter by course"
          value={course}
          onChange={e => {
            setCourse(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All courses</option>
          {courses.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          aria-label="Filter by semester"
          value={semester}
          onChange={e => {
            setSemester(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>

        <select
          aria-label="Sort students"
          value={sort}
          onChange={e => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>

        {hasFilters && (
          <button className="btn btn-light" onClick={clearFilters}>
            <X size={16} /> Clear
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}

      {/* show "loading" only the first time, after that keep the old list until new data comes */}
      {total === null ? (
        !error && <TableSkeleton />
      ) : students.length === 0 ? (
        hasFilters ? (
          <EmptyState
            icon={<SearchX size={26} />}
            title="No students match your search"
            text="Try another name or roll number, or clear the filters."
            action={
              <button className="btn btn-light" onClick={clearFilters}>
                <X size={16} /> Clear filters
              </button>
            }
          />
        ) : (
          <EmptyState
            icon={<Users size={26} />}
            title="No students yet"
            text="Students you add will show up here."
            action={
              <Link to="/students/add" className="btn btn-primary">
                <Plus size={18} /> Add student
              </Link>
            }
          />
        )
      ) : (
        <div className={loading ? 'fade' : ''}>
          <StudentTable students={students} onDelete={setToDelete} />
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}

      <Toast message={message} />

      {toDelete && (
        <ConfirmDialog
          title="Delete student?"
          message={`${toDelete.name} (${toDelete.rollNo}) will be removed permanently.`}
          confirmText="Delete student"
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default Students;
