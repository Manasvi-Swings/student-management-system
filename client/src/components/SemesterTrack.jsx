// shows the semester as 8 small steps:
// finished semesters are green, the current one is yellow, the rest are grey
function SemesterTrack({ semester, total = 8 }) {
  const steps = [];

  for (let i = 1; i <= total; i++) {
    let className = 'sem-step';
    if (i < semester) className += ' done';
    if (i === semester) className += ' current';
    steps.push(<span key={i} className={className}></span>);
  }

  return (
    <span className="sem-track" role="img" aria-label={`Semester ${semester} of ${total}`}>
      {steps}
    </span>
  );
}

export default SemesterTrack;
