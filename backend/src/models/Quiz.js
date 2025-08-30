const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  type: { type: String, enum: ['mcq','tf','short'], default: 'mcq' },
  stem: String,
  options: [String],
  answer: mongoose.Schema.Types.Mixed, // for mcq index, tf boolean, short string
  tags: [String]
}, { timestamps: true });

const QuizSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  title: String,
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  settings: { timeLimit: Number, attempts: { type: Number, default: 3 } }
}, { timestamps: true });

const AttemptSchema = new mongoose.Schema({
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  answers: [mongoose.Schema.Types.Mixed],
  score: Number,
  feedback: [String],
  startedAt: Date,
  finishedAt: Date
}, { timestamps: true });

module.exports = {
  Question: mongoose.model('Question', QuestionSchema),
  Quiz: mongoose.model('Quiz', QuizSchema),
  Attempt: mongoose.model('Attempt', AttemptSchema)
};
