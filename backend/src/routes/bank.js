const express = require('express');
const { auth } = require('../middleware/auth');
const { Question } = require('../models/Quiz');
const router = express.Router();

router.get('/', auth(true), async (req,res) => {
  const { tag, q } = req.query;
  const filter = {};
  if (tag) filter.tags = String(tag);
  if (q) filter.stem = { $regex: String(q), $options: 'i' };
  const list = await Question.find(filter).sort({ updatedAt: -1 }).limit(100);
  res.json(list);
});

router.post('/', auth(true), async (req,res) => {
  if (req.user.role === 'student') return res.status(403).json({ error: 'Forbidden' });
  const q = await Question.create(req.body);
  res.json(q);
});

router.patch('/:id', auth(true), async (req,res) => {
  if (req.user.role === 'student') return res.status(403).json({ error: 'Forbidden' });
  const q = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(q);
});

router.delete('/:id', auth(true), async (req,res) => {
  if (req.user.role === 'student') return res.status(403).json({ error: 'Forbidden' });
  await Question.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
