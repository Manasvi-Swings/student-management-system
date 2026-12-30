const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const createToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      token: createToken(admin._id),
      admin: { id: admin._id, name: admin.name, email: admin.email }
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
};

// GET /api/auth/me - details of the logged in admin
const getMe = (req, res) => {
  res.json(req.admin);
};

// PUT /api/auth/me - change the name of the logged in admin
const updateProfile = async (req, res) => {
  try {
    const { name } = req.body || {};

    if (typeof name !== 'string' || name.trim().length < 3) {
      return res.status(400).json({ message: 'Name must be at least 3 characters' });
    }

    const admin = await Admin.findById(req.admin._id);
    admin.name = name.trim();
    await admin.save();

    res.json({ id: admin._id, name: admin.name, email: admin.email });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
};

// PUT /api/auth/password - change the password (the current one must be right)
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};

    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || !currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    const admin = await Admin.findById(req.admin._id);
    if (!(await admin.matchPassword(currentPassword))) {
      return res.status(400).json({ message: 'Current password is not correct' });
    }
    if (currentPassword === newPassword) {
      return res.status(400).json({ message: 'New password must be different from the current one' });
    }

    admin.password = newPassword; // hashed again by the pre save hook
    await admin.save();

    res.json({ message: 'Password changed' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
};

module.exports = { login, getMe, updateProfile, changePassword };
