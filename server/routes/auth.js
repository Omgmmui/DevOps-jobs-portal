const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

let useMongoDB = false;
let User;

try {
  User = require('../models/User');
  useMongoDB = true;
} catch (e) {
  const db = require('../db');
  User = db.users;
}

const router = express.Router();

const authenticate = async (email, password) => {
  if (useMongoDB) {
    const user = await User.findOne({ email });
    if (!user) return null;
    const isMatch = await user.comparePassword(password);
    return isMatch ? user : null;
  } else {
    const user = await User.findOne({ email });
    if (!user) return null;
    const isMatch = await bcrypt.compare(password, user.password);
    return isMatch ? user : null;
  }
};

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    let existingUser;
    if (useMongoDB) {
      existingUser = await User.findOne({ email });
    } else {
      existingUser = await User.findOne({ email });
    }
    
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    let user;
    if (useMongoDB) {
      user = new User({ name, email, password, role });
      await user.save();
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'jobseeker'
      });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await authenticate(email, password);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;