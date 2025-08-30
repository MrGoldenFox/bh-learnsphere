const mongoose = require('mongoose');
const ReviewSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  text: String
}, { timestamps: true });
module.exports = mongoose.model('Review', ReviewSchema);
