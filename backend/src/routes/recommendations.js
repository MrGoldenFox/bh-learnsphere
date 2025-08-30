const express = require('express');
const { auth } = require('../middleware/auth');
const { Course } = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const router = express.Router();

function jaccard(a, b){
  const A = new Set(a || []), B = new Set(b || []);
  const inter = new Set([...A].filter(x=>B.has(x))).size;
  const uni = new Set([...A, ...B]).size || 1;
  return inter / uni;
}

router.get('/', auth(true), async (req,res) => {
  // Simple rule-based: tag overlap + popularity (enrolled stat)
  const my = await Enrollment.find({ userId: req.user.id }).populate('courseId');
  const myTags = new Set();
  my.forEach(e => (e.courseId?.tags || []).forEach(t => myTags.add(t)));
  const all = await Course.find({ isPublished: true });
  const scored = all.map(c => {
    const sim = jaccard([...myTags], c.tags || []);
    const pop = (c.stats?.enrolled || 0);
    const score = 0.7 * sim + 0.3 * (Math.min(pop, 1000) / 1000);
    return { course: c, score };
  }).sort((a,b)=>b.score-a.score).slice(0, 6);
  res.json(scored.map(s => s.course));
});

module.exports = router;
