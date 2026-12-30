import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import CourseChip from './CourseChip';
import SemesterTrack from './SemesterTrack';
import { getCourseColor } from '../utils/courseColors';

// the same students as the table, shown as index cards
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
            <div className="card-top">
              <input
                type="checkbox"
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
            </div>

            {/* name part, with the red line of an index card under it */}
            <div className="card-person">
              <Avatar name={student.name} course={student.course} size={48} />
              <div className="card-who">
                <Link to={`/students/${student._id}`} className="name-link card-name">
                  {student.name}
                </Link>
                <span className="card-roll">
                  {student.rollNo}
                  {student.city && `, ${student.city}`}
                </span>
              </div>
            </div>

            <div className="card-foot">
              <CourseChip course={student.course} />
              <span className="sem-cell">
                <SemesterTrack semester={student.semester} />
                <span className="sem-label">Sem {student.semester}</span>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default StudentGrid;
