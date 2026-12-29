// creates the admin account used to log in (details are taken from .env)
// run: npm run create-admin
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

dotenv.config();

const createAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log('Please set ADMIN_EMAIL and ADMIN_PASSWORD in the .env file');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const exists = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });
    if (exists) {
      console.log('Admin already exists:', exists.email);
    } else {
      const admin = await Admin.create({
        name: ADMIN_NAME || 'Admin',
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD
      });
      console.log('Admin created:', admin.email);
    }
  } catch (err) {
    console.log('Could not create admin:', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
