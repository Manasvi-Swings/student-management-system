import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from './Avatar';
import CourseChip from './CourseChip';
import SemesterTrack from './SemesterTrack';

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return <p className="card empty">No students found</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Phone</th>
            <th>
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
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
              <td>{student.phone || '-'}</td>
              <td>
                <div className="row-actions">
                  <Link
                    to={`/students/${student._id}`}
                    className="icon-action"
                    title="View"
                    aria-label={`View ${student.name}`}
                  >
                    <Eye size={17} />
                  </Link>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
