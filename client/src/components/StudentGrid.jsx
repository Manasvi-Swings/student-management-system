import { Link } from 'react-router-dom';
import { Eye, MapPin, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import CourseChip from './CourseChip';
import SemesterTrack from './SemesterTrack';
import { getCourseColor } from '../utils/courseColors';

// the same students as the table, shown as cards
function StudentGrid({ students, selected, onSelect, onView, onDelete }) {
  return (
    <ul className="student-grid">
      {students.map(student => {
        const isSelected = selected.includes(student._id);
        return (
          <li
            key={student._id}
            className={isSelected ? 'student-card selected' : 'student-card'}
            style={{ '--c': getCourseColor(student.course) }}
          >
            <input
              type="checkbox"
              className="card-check"
              checked={isSelected}
              onChange={() => onSelect(student._id)}
              aria-label={`Select ${student.name}`}
            />

            <div className="card-actions">
              <button
                className="icon-action"
                title="Quick view"
                aria-label={`Quick view of ${student.name}`}
                onClick={() => onView(student)}
              >
                <Eye size={16} />
              </button>
              <Link
                to={`/students/${student._id}/edit`}
                className="icon-action"
                title="Edit"
                aria-label={`Edit ${student.name}`}
              >
                <Pencil size={16} />
              </Link>
              <button
                className="icon-action danger"
                title="Delete"
                aria-label={`Delete ${student.name}`}
                onClick={() => onDelete(student)}
              >
                <Trash2 size={16} />
              </button>
            </div>

            <Avatar name={student.name} course={student.course} size={58} />
            <Link to={`/students/${student._id}`} className="name-link card-name">
              {student.name}
            </Link>
            <span className="card-roll">
              {student.rollNo}
              {student.city && (
                <>
                  <MapPin size={13} />
                  <span className="card-city">{student.city}</span>
                </>
              )}
            </span>
            <CourseChip course={student.course} />

            <div className="card-foot">
              <SemesterTrack semester={student.semester} />
              <span className="sem-label">Sem {student.semester} of 8</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default StudentGrid;
