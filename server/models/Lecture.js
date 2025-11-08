const mongoose = require('mongoose');

const LectureSchema = new mongoose.Schema({
  title: String,
  type: { type: String, enum: ['video','text'], default: 'video' },
  content: String,
  durationMinutes: Number
});

module.exports = mongoose.model('Lecture', LectureSchema);
