import { Link } from 'react-router-dom';

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return <p className="card empty">No students found</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.rollNo}</td>
              <td>
                <Link to={`/students/${student._id}`} className="name-link">
                  {student.name}
                </Link>
              </td>
              <td>{student.course}</td>
              <td>{student.semester}</td>
              <td>{student.email}</td>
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
