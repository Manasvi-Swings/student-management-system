// adds sample students to the database (old students are removed first)
// run: npm run seed
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const students = require('./data/students.json');

dotenv.config();

const seedStudents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Student.deleteMany();
    await Student.insertMany(students);
    console.log(`${students.length} sample students added`);
  } catch (err) {
    console.log('Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedStudents();
