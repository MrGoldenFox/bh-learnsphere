const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  title: String,
  content: String,
  videoUrl: String,
  order: Number,
}, { timestamps: true });

const CourseSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true },
  desc: String,
  tags: [String],
  level: { type: String, default: 'beginner' },
  price: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true },
  sections: [{ title: String }],
  instructors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  stats: { enrolled: { type: Number, default: 0 }, rating: { type: Number, default: 5 } }
}, { timestamps: true });

module.exports = {
  Course: mongoose.model('Course', CourseSchema),
  Lesson: mongoose.model('Lesson', LessonSchema)
};
