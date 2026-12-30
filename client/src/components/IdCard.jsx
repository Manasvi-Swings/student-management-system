import { GraduationCap } from 'lucide-react';
import Avatar from './Avatar';
import { getCourseColor } from '../utils/courseColors';

// academic session like "2026-27", a new session starts in July
const getSession = () => {
  const now = new Date();
  const start = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  return `${start}-${String(start + 1).slice(2)}`;
};

// student id card, used on the details page (can be printed) and as a live preview in the form
function IdCard({ name, rollNo, course, semester, city }) {
  return (
    <div className="id-card" style={{ '--c': getCourseColor(course) }}>
      <div className="id-head">
        <span className="id-logo">
          <GraduationCap size={18} />
        </span>
        <div>
          <strong>Student Management</strong>
          <small>Student identity card</small>
        </div>
      </div>

      <div className="id-body">
        <Avatar name={name || '?'} course={course} size={66} />
        <div className="id-info">
          <strong className="id-name">{name || 'Student name'}</strong>
          <span className="id-roll">{rollNo || 'Roll no'}</span>
          <dl>
            <div>
              <dt>Course</dt>
              <dd>{course || '-'}</dd>
            </div>
            <div>
              <dt>Semester</dt>
              <dd>{semester || '-'}</dd>
            </div>
            <div>
              <dt>Session</dt>
              <dd>{getSession()}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="id-foot">
        <span>{city}</span>
        <span className="id-sign">Admin signature</span>
      </div>
    </div>
  );
}

export default IdCard;
