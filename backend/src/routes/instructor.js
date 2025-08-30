const express = require('express');
const { auth } = require('../middleware/auth');
const { Course, Lesson } = require('../models/Course');
const QuizBundle = require('../models/Quiz');
const router = express.Router();

// List instructor courses
router.get('/courses', auth(true), async (req,res) => {
  if (req.user.role !== 'instructor' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const courses = await Course.find({ instructors: req.user.id }).sort({ updatedAt: -1 });
  res.json(courses);
});

// Create course
router.post('/courses', auth(true), async (req,res) => {
  if (req.user.role !== 'instructor' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const { title, desc, tags=[], level='beginner' } = req.body;
  const slug = (title || 'course').toLowerCase().replace(/[^a-z0-9]+/g,'-') + '-' + Math.random().toString(36).slice(2,6);
  const c = await Course.create({ title, slug, desc, tags, level, instructors: [req.user.id], isPublished: true, sections: [{ title: 'Main' }] });
  res.json(c);
});

// Update course
router.patch('/courses/:id', auth(true), async (req,res) => {
  if (req.user.role !== 'instructor' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const c = await Course.findOneAndUpdate({ _id: req.params.id, instructors: req.user.id }, req.body, { new: true });
  if (!c) return res.status(404).json({ error: 'Not found' });
  res.json(c);
});

// Add lesson
router.post('/courses/:id/lessons', auth(true), async (req,res) => {
  if (req.user.role !== 'instructor' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const { title, content='', videoUrl='' } = req.body;
  const count = await Lesson.countDocuments({ courseId: req.params.id });
  const l = await Lesson.create({ courseId: req.params.id, title, content, videoUrl, order: count + 1 });
  res.json(l);
});

module.exports = router;
