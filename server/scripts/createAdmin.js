const mongoose = require('mongoose');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  const adminExists = await User.findOne({ email: 'admin@devopsjobs.com' });
  if (adminExists) {
    console.log('Admin already exists');
    process.exit();
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = new User({
    name: 'Admin',
    email: 'admin@devopsjobs.com',
    password: hashedPassword,
    role: 'admin',
  });

  await admin.save();
  console.log('Admin created: admin@devopsjobs.com / admin123');
  process.exit();
};

createAdmin();