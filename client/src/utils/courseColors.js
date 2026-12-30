// every course gets its own colour, used in chips, avatars and charts
// (chips and avatars mix this colour with the theme, so it works in light and dark mode)
const courseColors = {
  'B.Tech CSE': '#6d5dfc',
  'B.Tech IT': '#0ea5e9',
  'B.Tech ECE': '#f59e0b',
  'B.Tech ME': '#f43f5e',
  BCA: '#14b8a6',
  MCA: '#10b981',
  BBA: '#d946ef'
};

const otherCourse = '#64748b';

export function getCourseColor(course) {
  return courseColors[course] || otherCourse;
}
