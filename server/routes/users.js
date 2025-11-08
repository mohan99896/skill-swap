const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// get current user
router.get('/me', auth, async (req,res) => {
  res.json(req.user);
});

// update profile
router.put('/me', auth, async (req,res) => {
  const { name, bio, avatar } = req.body;
  if (name) req.user.name = name;
  if (bio) req.user.bio = bio;
  if (avatar) req.user.avatar = avatar;
  await req.user.save();
  res.json(req.user);
});

module.exports = router;
