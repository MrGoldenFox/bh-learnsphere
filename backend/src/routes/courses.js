const express = require('express');
const { auth } = require('../middleware/auth');
const { Course, Lesson } = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const router = express.Router();

router.get('/', async (req,res) => {
  const { q, tag } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: String(q), $options: 'i' };
  if (tag) filter.tags = String(tag);
  const courses = await Course.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json(courses);
});

router.get('/:id', async (req,res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ error: 'Not found' });
  const lessons = await Lesson.find({ courseId: course._id }).sort({ order: 1 });
  res.json({ course, lessons });
});

router.post('/:id/enroll', auth(true), async (req,res) => {
  const courseId = req.params.id;
  const userId = req.user.id;
  const exists = await Enrollment.findOne({ userId, courseId });
  if (exists) return res.json(exists);
  const enr = await Enrollment.create({ userId, courseId, status: 'active', progress: 0, startedAt: new Date() });
  res.json(enr);
});

module.exports = router;
