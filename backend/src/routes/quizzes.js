const express = require('express');
const { auth } = require('../middleware/auth');
const { Quiz, Question, Attempt } = require('../models/Quiz');

const router = express.Router();

router.get('/:id', auth(true), async (req,res) => {
  const quiz = await Quiz.findById(req.params.id).populate('questions');
  if (!quiz) return res.status(404).json({ error: 'Not found' });
  // Hide answers
  const safe = {
    _id: quiz._id,
    title: quiz.title,
    courseId: quiz.courseId,
    settings: quiz.settings,
    questions: quiz.questions.map(q => ({ _id: q._id, type: q.type, stem: q.stem, options: q.options }))
  };
  res.json(safe);
});

router.post('/:id/attempt', auth(true), async (req,res) => {
  const quiz = await Quiz.findById(req.params.id).populate('questions');
  if (!quiz) return res.status(404).json({ error: 'Not found' });
  const { answers=[] } = req.body;
  let score = 0; const feedback = [];
  quiz.questions.forEach((q, idx) => {
    const a = answers[idx];
    if (q.type === 'mcq' && typeof a === 'number') {
      const ok = a === q.answer;
      if (ok) score += 1;
      feedback.push(ok ? '✅ Correct' : '❌ Incorrect');
    } else if (q.type === 'tf' && typeof a === 'boolean') {
      const ok = a === q.answer;
      if (ok) score += 1;
      feedback.push(ok ? '✅ Correct' : '❌ Incorrect');
    } else {
      feedback.push('⏳ Manual review');
    }
  });
  const att = await Attempt.create({ quizId: quiz._id, userId: req.user.id, answers, score, feedback, startedAt: new Date(), finishedAt: new Date() });
  res.json({ score, max: quiz.questions.length, feedback, attemptId: att._id });
});

module.exports = router;

router.get('/', async (req,res)=>{ const qs = await Quiz.find({}, { title:1 }).sort({ createdAt:-1 }); res.json(qs); });

router.post('/', auth(true), async (req,res) => {
  if (req.user.role === 'student') return res.status(403).json({ error: 'Forbidden' });
  const { courseId, title, questionIds=[], settings={} } = req.body;
  const qz = await Quiz.create({ courseId, title, questions: questionIds, settings });
  res.json(qz);
});

// List quizzes for a course
router.get('/by-course/:courseId', async (req,res) => {
  try {
    const list = await Quiz.find({ courseId: req.params.courseId }).select('_id title').lean();
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }) }
});
