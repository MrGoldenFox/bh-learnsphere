const express = require('express');
const { auth } = require('../middleware/auth');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');

const router = express.Router();

router.get('/profile', auth(true), async (req,res) => {
  const user = await User.findById(req.user.id).select('-passwordHash');
  res.json(user);
});

router.get('/enrollments', auth(true), async (req,res) => {
  const list = await Enrollment.find({ userId: req.user.id }).populate('courseId');
  res.json(list);
});

module.exports = router;
