const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');

router.get('/me', auth, async (req,res) => {
  res.json({ credits: req.user.credits });
});

router.post('/add', auth, async (req,res) => {
  const { amount } = req.body;
  req.user.credits += Number(amount);
  await req.user.save();
  await Transaction.create({ user: req.user._id, type: 'credit_add', amount, meta:{} });
  res.json({ credits: req.user.credits });
});

router.get('/transactions', auth, async (req,res) => {
  const tx = await Transaction.find({ user: req.user._id }).sort({ createdAt:-1 }).limit(50);
  res.json(tx);
});

module.exports = router;
