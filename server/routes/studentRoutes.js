const express = require('express');
const {
  getStudents,
  getCourses,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');

const router = express.Router();

router.get('/', getStudents);
router.post('/', addStudent);
router.get('/courses', getCourses);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
