// adds sample students to the database (old students are removed first)
// run: npm run seed
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const sampleStudents = require('./data/students.json');

dotenv.config();

// each sample student has "monthsAgo" and "day", so the admission dates
// are always spread over the last 6 months, whenever the seed is run
const withDates = () => {
  const now = new Date();
  return sampleStudents.map(({ monthsAgo, day, ...student }) => {
    let date = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day, 10, 30);
    if (date > now) date = now; // never in the future
    return { ...student, createdAt: date, updatedAt: date };
  });
};

const seedStudents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Student.deleteMany();
    const students = withDates();
    await Student.insertMany(students, { timestamps: false });
    console.log(`${students.length} sample students added`);
  } catch (err) {
    console.log('Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedStudents();
