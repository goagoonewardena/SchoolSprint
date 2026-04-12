const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../data/users');

const router = express.Router();

// Signup route
router.post('/signup', async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const normalizedUsername = String(username || '').trim();

    if (!normalizedUsername || !password || !normalizedEmail) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const existingUser = await User.findOne({ $or: [{ username: normalizedUsername }, { email: normalizedEmail }] });
    if (existingUser) {
      return res.status(409).json({ error: 'Username or email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username: normalizedUsername, password: hashedPassword, email: normalizedEmail });
    await newUser.save();
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: 'admin',
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});


// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: 'admin',
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update profile route
router.put('/profile/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    const normalizedUsername = String(username || '').trim();
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!normalizedUsername || !normalizedEmail) {
      return res.status(400).json({ error: 'Username and email are required' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const duplicateUser = await User.findOne({
      _id: { $ne: id },
      $or: [{ username: normalizedUsername }, { email: normalizedEmail }],
    });

    if (duplicateUser) {
      return res.status(409).json({ error: 'Username or email already exists' });
    }

    user.username = normalizedUsername;
    user.email = normalizedEmail;

    if (password && String(password).trim()) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: 'admin',
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
