// every course gets its own colour, used in chips, avatars and charts
// (chips and avatars mix this colour with the theme, so it works in light and dark mode)
// the colours are picked so that no two courses look alike
const courseColors = {
  'B.Tech CSE': '#6d5dfc',
  'B.Tech IT': '#38bdf8',
  'B.Tech ECE': '#f59e0b',
  'B.Tech ME': '#f43f5e',
  BCA: '#0d9488',
  MCA: '#84cc16',
  BBA: '#d946ef'
};

const otherCourse = '#64748b';

export function getCourseColor(course) {
  return courseColors[course] || otherCourse;
}
