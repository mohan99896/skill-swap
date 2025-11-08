const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// register
router.post('/register', async (req,res) => {
  try {
    const { name, email, password, avatar, bio } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: 'Email exists' });
    const hashed = password ? await bcrypt.hash(password, 10) : undefined;
    const user = new User({ name, email, password: hashed, avatar, bio });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret');
    res.json({ token, user });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// login
router.post('/login', async (req,res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
    if (!user.password) return res.status(400).json({ msg: 'Password login not available' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ msg: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret');
    res.json({ token, user });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
