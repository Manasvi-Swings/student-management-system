import { getCourseColor } from '../utils/courseColors';

function CourseChip({ course }) {
  const color = getCourseColor(course);

  return (
    <span className="chip" style={{ color: color.text, background: color.bg }}>
      {course}
    </span>
  );
}

export default CourseChip;
