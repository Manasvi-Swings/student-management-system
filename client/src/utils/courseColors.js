// every course gets its own colour, used in chips, avatars and charts
// (chips and avatars mix this colour with the theme, so it works in light and dark mode)
// the colours are like ink colours, picked so that no two courses look alike
const courseColors = {
  'B.Tech CSE': '#1d4ed8',
  'B.Tech IT': '#0891b2',
  'B.Tech ECE': '#ca8a04',
  'B.Tech ME': '#78350f',
  BCA: '#4d7c0f',
  MCA: '#9333ea',
  BBA: '#db2777'
};

const otherCourse = '#64748b';

export function getCourseColor(course) {
  return courseColors[course] || otherCourse;
}
