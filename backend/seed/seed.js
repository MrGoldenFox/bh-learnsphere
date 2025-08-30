const mongoose = require('mongoose');
const { connect } = require('../src/db');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../src/models/User');
const { Course, Lesson } = require('../src/models/Course');
const { Quiz, Question } = require('../src/models/Quiz');
const Enrollment = require('../src/models/Enrollment');

dotenv.config({ path: __dirname + '/../.env' });

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/learnsphere';

async function main() {
  await connect();
  console.log('Mongo connected for seeding');

  await Promise.all([
    User.deleteMany({}), Course.deleteMany({}), Lesson.deleteMany({}),
    Quiz.deleteMany({}), Question.deleteMany({}), Enrollment.deleteMany({})
  ]);

  const pass = await bcrypt.hash('Pass123!', 10);
  const adminEmail = process.env.ADMIN_EMAIL || 'mrgoldenfoxnear@gmail.com';
  const adminPass = process.env.ADMIN_PASSWORD || 'admin';
  const [admin, instr, stud] = await Promise.all([
    User.create({ name: 'Admin', email: adminEmail, role: 'admin', passwordHash: await bcrypt.hash(adminPass, 10) }),
    User.create({ name: 'Instructor', email: 'instructor@demo.com', role: 'instructor', passwordHash: pass }),
    User.create({ name: 'Student', email: 'student@demo.com', role: 'student', passwordHash: pass }),
  ]);

  const course1 = await Course.create({
    title: 'JavaScript Fundamentals',
    slug: 'js-fundamentals',
    desc: 'Learn the basics of JS with hands-on lessons.',
    tags: ['javascript','programming'],
    level: 'beginner',
    price: 0,
    isPublished: true,
    sections: [{ title: 'Intro' }, { title: 'Core' }],
    instructors: [instr._id],
    stats: { enrolled: 1, rating: 5 }
  });
  const course2 = await Course.create({
    title: 'React Essentials',
    slug: 'react-essentials',
    desc: 'Build modern UIs with React and Vite.',
    tags: ['react','frontend'],
    level: 'intermediate',
    price: 0,
    isPublished: true,
    sections: [{ title: 'Setup' }, { title: 'Components' }],
    instructors: [instr._id],
    stats: { enrolled: 1, rating: 5 }
  });

  await Lesson.insertMany([
    { courseId: course1._id, title: 'What is JS?', content: 'JS intro...', order: 1 },
    { courseId: course1._id, title: 'Variables', content: 'let/const/var...', order: 2 },
    { courseId: course2._id, title: 'Vite Setup', content: 'Create Vite app...', order: 1 },
    { courseId: course2._id, title: 'Components', content: 'JSX, props, state...', order: 2 },
  ]);

  // Quiz for course1
  const q1 = await Question.create({ type:'mcq', stem:'Which is NOT a JS primitive?', options:['string','number','array','boolean'], answer:2 });
  const q2 = await Question.create({ type:'tf', stem:'const creates an immutable binding.', options:[], answer:true });
  const q3 = await Question.create({ type:'short', stem:'Name a method to convert JSON string to object.', options:[], answer:'JSON.parse' });
  const quiz1 = await Quiz.create({ courseId: course1._id, title: 'JS Basics Quiz', questions:[q1._id,q2._id,q3._id], settings:{ timeLimit: 600, attempts: 3 } });

  await Enrollment.create({ userId: stud._id, courseId: course1._id, status: 'active', progress: 0, startedAt: new Date() });

  console.log('Seed complete');
  await mongoose.disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
