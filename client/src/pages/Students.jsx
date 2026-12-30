import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Download, LayoutGrid, List, Plus, Search, SearchX, Trash2, Users, X } from 'lucide-react';
import api from '../api/axios';
import StudentTable from '../components/StudentTable';
import StudentGrid from '../components/StudentGrid';
import StudentDrawer from '../components/StudentDrawer';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import EmptyState from '../components/EmptyState';
import TableSkeleton from '../components/TableSkeleton';
import useTitle from '../hooks/useTitle';

const PAGE_SIZE = 12;
const DEFAULT_SORT = 'createdAt-desc';

// value is "field-order", it is split before sending to the api
const sortOptions = [
  { value: 'createdAt-desc', label: 'Newest first' },
  { value: 'createdAt-asc', label: 'Oldest first' },
  { value: 'name-asc', label: 'Name (A to Z)' },
  { value: 'name-desc', label: 'Name (Z to A)' },
  { value: 'rollNo-asc', label: 'Roll no (A to Z)' },
  { value: 'rollNo-desc', label: 'Roll no (Z to A)' },
  { value: 'course-asc', label: 'Course (A to Z)' },
  { value: 'course-desc', label: 'Course (Z to A)' },
  { value: 'semester-asc', label: 'Semester (low to high)' },
  { value: 'semester-desc', label: 'Semester (high to low)' },
  { value: 'city-asc', label: 'City (A to Z)' },
  { value: 'city-desc', label: 'City (Z to A)' }
];

// table or cards, remembered in the browser
const getSavedView = () => {
  try {
    return localStorage.getItem('studentsView') === 'grid' ? 'grid' : 'table';
  } catch {
    return 'table';
  }
};

function Students() {
  useTitle('Students');
  const [students, setStudents] = useState([]);
  // null until the first response comes
  const [total, setTotal] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [view, setView] = useState(getSavedView);
  const [selected, setSelected] = useState([]);
  const [viewing, setViewing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [bulkDelete, setBulkDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [courses, setCourses] = useState([]);

  // filters live in the url (?q=&course=&page=), so the back button and links keep them
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const course = params.get('course') || '';
  const semester = params.get('semester') || '';
  const gender = params.get('gender') || '';
  const sort = params.get('sort') || DEFAULT_SORT;
  const page = Math.max(parseInt(params.get('page')) || 1, 1);
  const [sortBy, order] = sort.split('-');

  // change some values in the url, empty values are removed
  // (any filter change goes back to page 1)
  const updateParams = useCallback(
    (changes, keepPage = false) => {
      setParams(
        prev => {
          const next = new URLSearchParams(prev);
          Object.entries(changes).forEach(([key, value]) => {
            if (value === '' || value === null) next.delete(key);
            else next.set(key, value);
          });
          if (!keepPage) next.delete('page');
          if (next.get('sort') === DEFAULT_SORT) next.delete('sort');
          if (next.get('page') === '1') next.delete('page');
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  // message sent from the add / edit / details page
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(location.state?.message || '');

  // remove the message from history so it does not show again on refresh
  useEffect(() => {
    if (location.state?.message) {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true, state: null });
    }
  }, [location, navigate]);

  // hide the message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  // course list for the filter dropdown
  useEffect(() => {
    api.get('/students/courses')
      .then(res => setCourses(res.data))
      .catch(() => setCourses([]));
  }, []);

  // text in the search box; it goes to the url when the user stops typing
  const [search, setSearch] = useState(query);
  const sentSearch = useRef(query);

  // the url changed from outside (a link or the back button): show that search
  useEffect(() => {
    if (query !== sentSearch.current) {
      sentSearch.current = query;
      setSearch(query);
    }
  }, [query]);

  useEffect(() => {
    const value = search.trim();
    if (value === sentSearch.current) return;
    const timer = setTimeout(() => {
      sentSearch.current = value;
      updateParams({ q: value });
    }, 400);
    return () => clearTimeout(timer);
  }, [search, updateParams]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    const apiParams = { search: query, course, semester, gender, sortBy, order, page, limit: PAGE_SIZE };

    api.get('/students', { params: apiParams })
      .then(res => {
        if (ignore) return;
        setStudents(res.data.students);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
        // keep only the selected students that are still on the screen
        const ids = res.data.students.map(s => s._id);
        setSelected(prev => prev.filter(id => ids.includes(id)));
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
  }, [query, course, semester, gender, sortBy, order, page, reload]);

  // page number in the url is too big (for example after deleting): go to the last page
  useEffect(() => {
    if (!loading && total > 0 && students.length === 0 && page > 1) {
      updateParams({ page: totalPages }, true);
    }
  }, [loading, total, students.length, page, totalPages, updateParams]);

  const changeView = value => {
    setView(value);
    try {
      localStorage.setItem('studentsView', value);
    } catch {
      // private mode: the choice is just not saved
    }
  };

  // clicking a column heading sorts by it, clicking again flips the order
  const handleSort = key => {
    const next = sortBy === key && order === 'asc' ? `${key}-desc` : `${key}-asc`;
    updateParams({ sort: next });
  };

  const toggleSelect = id => {
    setSelected(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    const allChecked = students.every(s => selected.includes(s._id));
    setSelected(allChecked ? [] : students.map(s => s._id));
  };

  // after deleting, go back a page if this page is now empty
  const afterDelete = count => {
    if (count >= students.length && page > 1) {
      updateParams({ page: page - 1 }, true);
    } else {
      setReload(r => r + 1);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);

    try {
      await api.delete(`/students/${toDelete._id}`);
      setMessage('Student deleted');
      afterDelete(1);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the student');
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  const confirmBulkDelete = async () => {
    setDeleting(true);

    try {
      const res = await api.post('/students/delete-many', { ids: selected });
      setMessage(res.data.message);
      setSelected([]);
      afterDelete(res.data.deleted);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the students');
    } finally {
      setDeleting(false);
      setBulkDelete(false);
    }
  };

  // download the filtered list as a csv file
  const exportCsv = async () => {
    setExporting(true);

    try {
      const res = await api.get('/students/export', {
        params: { search: query, course, semester, gender, sortBy, order },
        responseType: 'blob'
      });
      const url = URL.createObjectURL(res.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = `students-${new Date().toISOString().slice(0, 10)}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      setMessage('CSV file downloaded');
    } catch {
      setError('Could not export the students');
    } finally {
      setExporting(false);
    }
  };

  const closeDrawer = useCallback(() => setViewing(null), []);

  const hasFilters = Boolean(query || search || course || semester || gender);

  const clearFilters = () => {
    setSearch('');
    sentSearch.current = '';
    updateParams({ q: '', course: '', semester: '', gender: '' });
  };

  const from = total ? (page - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(page * PAGE_SIZE, total || 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>
            Students {total !== null && <span className="count">({total})</span>}
          </h2>
          <p className="muted page-sub">Search, sort and manage all student records</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-light" onClick={exportCsv} disabled={exporting || !total}>
            <Download size={17} /> {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <Link to="/students/add" className="btn btn-primary">
            <Plus size={18} /> Add student
          </Link>
        </div>
      </div>

      <div className="filters card">
        <div className="input-icon search-box">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search by name, roll no, email or city"
            aria-label="Search students"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select aria-label="Filter by course" value={course} onChange={e => updateParams({ course: e.target.value })}>
          <option value="">All courses</option>
          {courses.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          aria-label="Filter by semester"
          value={semester}
          onChange={e => updateParams({ semester: e.target.value })}
        >
          <option value="">All semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>

        <select aria-label="Filter by gender" value={gender} onChange={e => updateParams({ gender: e.target.value })}>
          <option value="">All genders</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
          <option value="Other">Other</option>
        </select>

        {hasFilters && (
          <button className="btn btn-light" onClick={clearFilters}>
            <X size={16} /> Clear
          </button>
        )}
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      {/* bar above the list: how many are shown, or what is selected */}
      {total > 0 && (
        <div className={selected.length > 0 ? 'list-bar has-selection' : 'list-bar'}>
          {selected.length > 0 ? (
            <>
              <span className="list-info">
                <strong>{selected.length} selected</strong>
                <button className="link-btn" onClick={() => setSelected([])}>Clear selection</button>
              </span>
              <button className="btn btn-danger btn-small" onClick={() => setBulkDelete(true)}>
                <Trash2 size={16} /> Delete selected
              </button>
            </>
          ) : (
            <>
              <span className="list-info">
                Showing {from}–{to} of {total} {total === 1 ? 'student' : 'students'}
              </span>
              <div className="list-tools">
                <select
                  className="sort-select"
                  aria-label="Sort students"
                  value={sort}
                  onChange={e => updateParams({ sort: e.target.value })}
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <div className="view-switch" role="group" aria-label="Show students as">
                  <button aria-pressed={view === 'table'} onClick={() => changeView('table')}>
                    <List size={16} /> Table
                  </button>
                  <button aria-pressed={view === 'grid'} onClick={() => changeView('grid')}>
                    <LayoutGrid size={16} /> Cards
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* show the skeleton only the first time, after that keep the old list until new data comes */}
      {total === null ? (
        !error && <TableSkeleton />
      ) : students.length === 0 ? (
        hasFilters ? (
          <EmptyState
            icon={<SearchX size={26} />}
            title="No students match your search"
            text="Try another name, roll number or city, or clear the filters."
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
          {view === 'table' ? (
            <StudentTable
              students={students}
              startIndex={(page - 1) * PAGE_SIZE}
              sortBy={sortBy}
              order={order}
              onSort={handleSort}
              selected={selected}
              onSelect={toggleSelect}
              onSelectAll={toggleSelectAll}
              onView={setViewing}
              onDelete={setToDelete}
            />
          ) : (
            <StudentGrid
              students={students}
              selected={selected}
              onSelect={toggleSelect}
              onView={setViewing}
              onDelete={setToDelete}
            />
          )}
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={p => updateParams({ page: p }, true)}
          />
        </div>
      )}

      <Toast message={message} />

      {viewing && (
        <StudentDrawer
          student={viewing}
          onClose={closeDrawer}
          onDelete={student => {
            setViewing(null);
            setToDelete(student);
          }}
        />
      )}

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

      {bulkDelete && (
        <ConfirmDialog
          title={`Delete ${selected.length} ${selected.length === 1 ? 'student' : 'students'}?`}
          message="The selected students will be removed permanently. This cannot be undone."
          confirmText={`Delete ${selected.length}`}
          busy={deleting}
          onConfirm={confirmBulkDelete}
          onCancel={() => setBulkDelete(false)}
        />
      )}
    </div>
  );
}

export default Students;
