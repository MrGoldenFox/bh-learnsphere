const mongoose = require('mongoose');
const EventSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  type: { type: String, index: true }, // view_course, enroll, complete_lesson, quiz_attempt
  meta: mongoose.Schema.Types.Mixed,
  ts: { type: Date, default: Date.now, index: true }
}, { timestamps: true });
module.exports = mongoose.model('Event', EventSchema);
