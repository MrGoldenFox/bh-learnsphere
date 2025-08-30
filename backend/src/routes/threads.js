const express = require('express');
const { auth } = require('../middleware/auth');
const { Thread, Message } = require('../models/Thread');
const router = express.Router();

router.post('/', auth(true), async (req,res) => {
  const t = await Thread.create({ courseId: req.body.courseId, title: req.body.title || 'Q&A', createdBy: req.user.id });
  res.json(t);
});

router.get('/', auth(true), async (req,res) => {
  const list = await Thread.find({ courseId: req.query.courseId }).sort({ createdAt: -1 });
  res.json(list);
});

router.get('/:id/messages', auth(true), async (req,res) => {
  const list = await Message.find({ threadId: req.params.id }).sort({ createdAt: 1 }).limit(200);
  res.json(list);
});

router.post('/:id/messages', auth(true), async (req,res) => {
  const m = await Message.create({ threadId: req.params.id, userId: req.user.id, text: req.body.text });
  res.json(m);
});

module.exports = router;
