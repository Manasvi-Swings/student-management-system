const express = require('express');
const {
  getStudents,
  getCourses,
  getStats,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  deleteManyStudents
} = require('../controllers/studentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// all student routes need login
router.use(protect);

router.get('/', getStudents);
router.post('/', addStudent);
router.get('/courses', getCourses);
router.get('/stats', getStats);
router.post('/delete-many', deleteManyStudents);
router.get('/:id', getStudentById);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
