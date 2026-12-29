const Admin = require('../models/Admin');

// creates the first admin from .env values when there is no admin in the database
// (useful on render, where we can not run "npm run create-admin" by hand)
const createDefaultAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return;

  try {
    const count = await Admin.countDocuments();
    if (count > 0) return;

    await Admin.create({
      name: ADMIN_NAME || 'Admin',
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD
    });
    console.log('Default admin created:', ADMIN_EMAIL);
  } catch (err) {
    console.log('Could not create default admin:', err.message);
  }
};

module.exports = createDefaultAdmin;
