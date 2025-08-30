const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
const { connect } = require('./db');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const quizRoutes = require('./routes/quizzes');
const meRoutes = require('./routes/me');

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CORS_ORIGIN?.split(',') || '*', methods: ['GET','POST'] } });
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: false }));

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/learnsphere';

connect().catch(err => { console.error('DB error', err); process.exit(1); });

app.get('/health', (req, res) => res.json({ ok: true, status: 'UP' }));

app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);
app.use('/quizzes', quizRoutes);
app.use('/me', meRoutes);
app.use('/instructor', require('./routes/instructor'));
app.use('/bank', require('./routes/bank'));
app.use('/analytics', require('./routes/analytics'));
app.use('/recommendations', require('./routes/recommendations'));
app.use('/threads', require('./routes/threads'));


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

io.on('connection', (socket)=>{
  socket.on('chat:message', (msg)=> io.emit('chat:message', { msg, ts: Date.now() }));
});
server.listen(PORT, () => console.log(`[API+WS] http://localhost:${PORT}`));
