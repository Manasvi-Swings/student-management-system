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

module.exports = { login, getMe };
