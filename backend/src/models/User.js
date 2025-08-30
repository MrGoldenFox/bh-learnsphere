const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  role: { type: String, enum: ['admin','instructor','student'], default: 'student' },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
