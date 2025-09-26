
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/user');

// GET user profile
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// UPDATE user profile (safe)
router.put('/', auth, async (req, res) => {
  try {
    console.log('--- Update Profile Request ---');
    console.log('Authenticated user ID:', req.user?.id);
    console.log('Request body:', req.body);

    const { name, email } = req.body;

    if (!name && !email) {
      return res.status(400).json({ msg: 'Provide name or email to update' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (name) user.name = name;

    if (email) {
      const existingUser = await User.findOne({ email });
      if (existingUser && existingUser._id.toString() !== req.user.id) {
        return res.status(400).json({ msg: 'Email already in use' });
      }
      user.email = email;
    }

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    });

  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).send('Server error');
  }
});

// EXPORT ROUTER — must be outside all functions!
module.exports = router;
