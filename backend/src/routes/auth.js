const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/login', async (req,res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: 'Invalid email or password' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: 'Invalid email or password' });
  const token = jwt.sign({ id: user._id, role: user.role, email: user.email, name: user.name }, process.env.JWT_SECRET || 'supersecretjwt', { expiresIn: '7d' });
  res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
});

router.post('/register', async (req,res) => {
  const { name, email, password, role='student' } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: 'Email already exists' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, role, passwordHash });
  res.json({ id: user._id });
});

router.get('/me', async (req,res) => {
  res.status(404).json({ error: 'Use GET /me/profile with Bearer token' });
});

module.exports = router;
