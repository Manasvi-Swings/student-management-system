import { getCourseColor } from '../utils/courseColors';

// circle with the first letters of the name, in the colour of the course
function Avatar({ name, course, size = 36 }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');
  const color = getCourseColor(course);

  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.38),
        color: color.text,
        background: color.bg
      }}
    >
      {initials}
    </span>
  );
}

export default Avatar;
