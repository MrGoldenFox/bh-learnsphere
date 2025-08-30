const express = require('express');
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const { Course } = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { Attempt } = require('../models/Quiz');
const Event = require('../models/Event');
const router = express.Router();

router.get('/admin', auth(true), async (req,res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const [users, courses, enrolls, attempts] = await Promise.all([
    User.countDocuments({}), Course.countDocuments({}), Enrollment.countDocuments({}), Attempt.countDocuments({})
  ]);
  res.json({ users, courses, enrolls, attempts });
});

router.get('/instructor', auth(true), async (req,res) => {
  if (req.user.role !== 'instructor' && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const courses = await Course.find({ instructors: req.user.id });
  const ids = courses.map(c => c._id);
  const [enrolls, attempts] = await Promise.all([
    Enrollment.countDocuments({ courseId: { $in: ids } }),
    Attempt.countDocuments({})
  ]);
  res.json({ myCourses: courses.length, enrolls, attempts });
});

module.exports = router;
