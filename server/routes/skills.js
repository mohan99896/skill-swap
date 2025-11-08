const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const Lecture = require('../models/Lecture');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// create skill
router.post('/', auth, async (req,res) => {
  const { title, description, category, lectures = [], published=false, priceCredits=1 } = req.body;
  const lectureDocs = await Lecture.insertMany(lectures || []);
  const skill = new Skill({
    title, description, category, owner: req.user._id,
    lectures: lectureDocs.map(l=>l._id),
    published, priceCredits
  });
  await skill.save();
  res.json(skill);
});

// list skills
router.get('/', async (req,res) => {
  const skills = await Skill.find().populate('owner','name avatar').limit(100);
  res.json(skills);
});

// get one
router.get('/:id', async (req,res) => {
  const skill = await Skill.findById(req.params.id).populate('owner','name avatar bio').populate('lectures');
  res.json(skill);
});

// buy/access skill (spend credits)
router.post('/:id/access', auth, async (req,res) => {
  const skill = await Skill.findById(req.params.id).populate('owner');
  if (!skill) return res.status(404).json({msg:'Not found'});
  if (String(skill.owner._id) === String(req.user._id)) return res.json({msg:'Owner access allowed'});

  const cost = skill.priceCredits || 1;
  if (req.user.credits < cost) return res.status(400).json({msg:'Not enough credits'});
  req.user.credits -= cost;
  await req.user.save();

  const owner = await User.findById(skill.owner._id);
  owner.credits += Math.round(cost * 0.8);
  await owner.save();

  await Transaction.create({ user: req.user._id, type: 'credit_spend', amount: cost, meta:{skill:skill._id} });
  await Transaction.create({ user: owner._id, type: 'credit_add', amount: Math.round(cost*0.8), meta:{skill:skill._id} });

  res.json({ msg:'Access granted', skill });
});

module.exports = router;
