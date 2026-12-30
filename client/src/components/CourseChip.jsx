import { getCourseColor } from '../utils/courseColors';

function CourseChip({ course }) {
  return (
    <span className="chip" style={{ '--c': getCourseColor(course) }}>
      {course}
    </span>
  );
}

export default CourseChip;
