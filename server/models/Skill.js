const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  lectures: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lecture' }],
  published: { type: Boolean, default: false },
  priceCredits: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Skill', SkillSchema);
