const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const auth = require('../middleware/auth');

// fetch conversation between me and another user
router.get('/conversation/:userId', auth, async (req,res) => {
  const u1 = req.user._id;
  const u2 = req.params.userId;
  const msgs = await Message.find({ $or:[
    { from: u1, to: u2 },
    { from: u2, to: u1 }
  ] }).sort({ createdAt: 1 });
  res.json(msgs);
});

module.exports = router;
