import { Link } from 'react-router-dom';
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
            <th>Actions</th>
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
              <td>{student.rollNo}</td>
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
              <td className="actions">
                <Link to={`/students/${student._id}/edit`} className="btn btn-small btn-light">
                  Edit
                </Link>
                <button className="btn btn-small btn-danger" onClick={() => onDelete(student)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
