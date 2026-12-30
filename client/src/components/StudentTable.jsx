import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, ChevronsUpDown, Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import CourseChip from './CourseChip';
import SemesterTrack from './SemesterTrack';

// columns that can be sorted by clicking the heading
const columns = [
  { key: 'name', label: 'Student' },
  { key: 'rollNo', label: 'Roll no' },
  { key: 'course', label: 'Course' },
  { key: 'semester', label: 'Semester' },
  { key: 'city', label: 'City' }
];

// startIndex is used for the serial numbers (page 2 starts after the students of page 1)
function StudentTable({ students, startIndex = 0, sortBy, order, onSort, selected, onSelect, onSelectAll, onView, onDelete }) {
  const allChecked = students.every(s => selected.includes(s._id));
  const someChecked = !allChecked && students.some(s => selected.includes(s._id));

  // "some selected" state of the top checkbox can only be set from js
  const allRef = useRef(null);
  useEffect(() => {
    allRef.current.indeterminate = someChecked;
  }, [someChecked]);

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="check-col">
              <input
                type="checkbox"
                ref={allRef}
                checked={allChecked}
                onChange={onSelectAll}
                aria-label="Select all students on this page"
              />
            </th>
            <th className="no-col">No.</th>
            {columns.map(col => {
              const active = sortBy === col.key;
              return (
                <th
                  key={col.key}
                  aria-sort={active ? (order === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  <button
                    type="button"
                    className={active ? 'sort-btn active' : 'sort-btn'}
                    onClick={() => onSort(col.key)}
                  >
                    {col.label}
                    {!active && <ChevronsUpDown size={14} />}
                    {active && order === 'asc' && <ArrowUp size={14} />}
                    {active && order === 'desc' && <ArrowDown size={14} />}
                  </button>
                </th>
              );
            })}
            <th>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, i) => {
            const isSelected = selected.includes(student._id);
            return (
              <tr key={student._id} className={isSelected ? 'selected' : ''}>
                <td className="check-col">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onSelect(student._id)}
                    aria-label={`Select ${student.name}`}
                  />
                </td>
                <td className="no-col">{String(startIndex + i + 1).padStart(2, '0')}</td>
                <td>
                  <div className="student-cell">
                    <Avatar name={student.name} course={student.course} />
                    <div>
                      <Link to={`/students/${student._id}`} className="name-link">
                        {student.name}
                      </Link>
                      <small>{student.email}</small>
                    </div>
                  </div>
                </td>
                <td className="roll-no">{student.rollNo}</td>
                <td>
                  <CourseChip course={student.course} />
                </td>
                <td>
                  <div className="sem-cell">
                    <SemesterTrack semester={student.semester} />
                    <span className="sem-label">Sem {student.semester}</span>
                  </div>
                </td>
                <td>{student.city || '-'}</td>
                <td>
                  <div className="row-actions">
                    <button
                      className="icon-action"
                      title="Quick view"
                      aria-label={`Quick view of ${student.name}`}
                      onClick={() => onView(student)}
                    >
                      <Eye size={17} />
                    </button>
                    <Link
                      to={`/students/${student._id}/edit`}
                      className="icon-action"
                      title="Edit"
                      aria-label={`Edit ${student.name}`}
                    >
                      <Pencil size={17} />
                    </Link>
                    <button
                      className="icon-action danger"
                      title="Delete"
                      aria-label={`Delete ${student.name}`}
                      onClick={() => onDelete(student)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
