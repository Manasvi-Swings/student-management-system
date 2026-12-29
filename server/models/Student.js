const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    course: { type: String, required: true, trim: true },
    semester: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    city: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
