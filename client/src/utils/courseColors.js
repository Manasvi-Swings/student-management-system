// every course gets its own colour: text, light background and a solid colour for charts
const courseColors = {
  'B.Tech CSE': { text: '#2b59c3', bg: '#e6edfb', bar: '#2b59c3' },
  'B.Tech IT': { text: '#0b6870', bg: '#e0f3f4', bar: '#0e8a95' },
  'B.Tech ECE': { text: '#8a5a12', bg: '#fbf1de', bar: '#d6962b' },
  'B.Tech ME': { text: '#a1452e', bg: '#f8e7e2', bar: '#c0583d' },
  BCA: { text: '#6b4fbb', bg: '#eeeaf9', bar: '#7b5fd0' },
  MCA: { text: '#256b4a', bg: '#e3f2ea', bar: '#2f8f63' },
  BBA: { text: '#b0306a', bg: '#f8e4ee', bar: '#c43f7d' }
};

const otherCourse = { text: '#4b5563', bg: '#eceeed', bar: '#8a948f' };

export function getCourseColor(course) {
  return courseColors[course] || otherCourse;
}
