const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// lets the request go ahead only if a valid token is sent
// header format: Authorization: Bearer <token>
const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, please login' });
  }

  let admin;
  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    admin = await Admin.findById(decoded.id).select('-password');
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token, please login again' });
  }

  if (!admin) {
    return res.status(401).json({ message: 'Not authorized, please login' });
  }

  req.admin = admin;
  next();
};

module.exports = { protect };
