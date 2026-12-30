const mongoose = require('mongoose');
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

const sortFields = ['name', 'rollNo', 'course', 'semester', 'city', 'createdAt'];

// mongodb filter from the search, course, semester and gender in the url
const buildFilter = query => {
  const { search, course, semester, gender } = query;
  const filter = {};

  if (search) {
    const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
    filter.$or = [{ name: regex }, { rollNo: regex }, { email: regex }, { city: regex }];
  }
  if (course) filter.course = course;
  if (semester) filter.semester = semester;
  if (gender) filter.gender = gender;

  return filter;
};

// sort from the url, newest first if nothing is given
const buildSort = query => {
  const sortBy = sortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const order = query.order === 'asc' ? 1 : -1;
  return { [sortBy]: order, _id: order };
};

// GET /api/students?search=&course=&semester=&gender=&page=&limit=&sortBy=&order=
const getStudents = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);
    const filter = buildFilter(req.query);

    const total = await Student.countDocuments(filter);
    const students = await Student.find(filter)
      .sort(buildSort(req.query))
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

// GET /api/students/stats - numbers for the dashboard
const getStats = async (req, res) => {
  try {
    const total = await Student.countDocuments();

    const byCourse = await Student.aggregate([
      { $group: { _id: '$course', count: { $sum: 1 } } },
      { $project: { _id: 0, course: '$_id', count: 1 } },
      { $sort: { count: -1, course: 1 } }
    ]);

    const bySemester = await Student.aggregate([
      { $group: { _id: '$semester', count: { $sum: 1 } } },
      { $project: { _id: 0, semester: '$_id', count: 1 } },
      { $sort: { semester: 1 } }
    ]);

    const byGender = await Student.aggregate([
      { $group: { _id: '$gender', count: { $sum: 1 } } },
      { $project: { _id: 0, gender: '$_id', count: 1 } },
      { $sort: { gender: 1 } }
    ]);

    const recent = await Student.find()
      .sort({ createdAt: -1, _id: -1 })
      .limit(5)
      .select('name rollNo course semester createdAt');

    // average semester of all students
    const average = await Student.aggregate([
      { $group: { _id: null, value: { $avg: '$semester' } } }
    ]);
    const avgSemester = average.length ? Math.round(average[0].value * 10) / 10 : 0;

    // students added in the current month
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const addedThisMonth = await Student.countDocuments({ createdAt: { $gte: monthStart } });

    // students added in each of the last 6 months (months with no students are 0)
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const monthly = await Student.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      }
    ]);
    const byMonth = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const found = monthly.find(
        m => m._id.year === date.getFullYear() && m._id.month === date.getMonth() + 1
      );
      byMonth.push({
        month: date.toLocaleString('en-US', { month: 'short' }),
        year: date.getFullYear(),
        count: found ? found.count : 0
      });
    }

    // top 5 cities
    const byCity = await Student.aggregate([
      { $match: { city: { $nin: [null, ''] } } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 5 },
      { $project: { _id: 0, city: '$_id', count: 1 } }
    ]);

    res.json({
      total,
      addedThisMonth,
      avgSemester,
      byCourse,
      bySemester,
      byGender,
      byMonth,
      byCity,
      recent
    });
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

// one csv cell: quotes when needed, and a ' in front of = + - @ so excel does not run it as a formula
const csvCell = value => {
  let text = value === undefined || value === null ? '' : String(value);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

// GET /api/students/export - same filters and sort as the list, gives a csv file
const exportStudents = async (req, res) => {
  try {
    const students = await Student.find(buildFilter(req.query))
      .sort(buildSort(req.query))
      .limit(5000);

    const header = ['Name', 'Roll No', 'Email', 'Phone', 'Course', 'Semester', 'Gender', 'City', 'Added On'];
    const rows = students.map(s =>
      [
        s.name,
        s.rollNo,
        s.email,
        s.phone,
        s.course,
        s.semester,
        s.gender,
        s.city,
        s.createdAt.toISOString().slice(0, 10)
      ]
        .map(csvCell)
        .join(',')
    );

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="students.csv"');
    // the BOM at the start tells Excel that the file is UTF-8
    res.send('﻿' + [header.join(','), ...rows].join('\n'));
  } catch (err) {
    sendError(res, err);
  }
};

// POST /api/students/delete-many  body: { ids: [...] }
const deleteManyStudents = async (req, res) => {
  try {
    const { ids } = req.body || {};

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Please select at least one student' });
    }
    if (ids.length > 100 || !ids.every(id => mongoose.isValidObjectId(id))) {
      return res.status(400).json({ message: 'Invalid list of students' });
    }

    const result = await Student.deleteMany({ _id: { $in: ids } });
    const count = result.deletedCount;
    res.json({
      message: `${count} ${count === 1 ? 'student' : 'students'} deleted`,
      deleted: count
    });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  getStudents,
  getCourses,
  getStats,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent,
  deleteManyStudents,
  exportStudents
};
