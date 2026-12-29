const Student = require('../models/Student');

// send a clear message for common mongoose errors
const sendError = (res, err) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e =>
      e.name === 'CastError' ? `Invalid value for ${e.path}` : e.message
    );
    return res.status(400).json({ message: messages.join(', ') });
  }
  if (err.code === 11000) {
    return res.status(400).json({ message: 'Roll number already exists' });
  }
  if (err.name === 'CastError') {
    const message = err.path === '_id' ? 'Invalid student id' : `Invalid value for ${err.path}`;
    return res.status(400).json({ message });
  }
  console.log(err);
  res.status(500).json({ message: 'Something went wrong' });
};

// escape special characters so the search text is used as plain text in regex
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const sortFields = ['name', 'rollNo', 'semester', 'createdAt'];

// GET /api/students?search=&course=&semester=&page=&limit=&sortBy=&order=
const getStudents = async (req, res) => {
  try {
    const { search, course, semester } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);
    const sortBy = sortFields.includes(req.query.sortBy) ? req.query.sortBy : 'createdAt';
    const order = req.query.order === 'asc' ? 1 : -1;
    const filter = {};

    if (search) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: regex }, { rollNo: regex }, { email: regex }];
    }
    if (course) filter.course = course;
    if (semester) filter.semester = semester;

    const total = await Student.countDocuments(filter);
    const students = await Student.find(filter)
      .sort({ [sortBy]: order, _id: order })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      students,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    });
  } catch (err) {
    sendError(res, err);
  }
};

// GET /api/students/courses - list of all courses (used in the filter dropdown)
const getCourses = async (req, res) => {
  try {
    const courses = await Student.distinct('course');
    res.json(courses.sort());
  } catch (err) {
    sendError(res, err);
  }
};

// GET /api/students/:id
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/students
const addStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    sendError(res, err);
  }
};

// PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    sendError(res, err);
  }
};

// DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  getStudents,
  getCourses,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
};
