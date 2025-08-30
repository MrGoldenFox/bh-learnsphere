# BH LearnSphere — Final Presentation

---
## Problem & Goal
- Разрозненные инструменты обучения → низкая вовлечённость.
- Цель: единая LMS с адаптивным обучением и аналитикой.

---
## Architecture
- MERN: React + Express + MongoDB + Socket.IO.
- Netlify (frontend) + Render (backend).

---
## Features
- Роли: Admin/Instructor/Student
- Content Management (курсы/уроки)
- Question Bank + Quiz Builder
- Auto-grading + Attempts
- Live Chat + Q&A
- Analytics dashboards
- AI recommendations

---
## Demo Flow
1) Create course → add lessons
2) Add questions → build quiz
3) Student enrolls → passes quiz
4) Analytics update
5) Recommendations

---
## AI Logic
- Jaccard по тегам + популярность
- Персонализированный путь (prerequisites + remedial)

---
## Results & Next Steps
- Готовый MVP + расширяемая архитектура
- Дальше: Stripe, OAuth, Proctoring-lite, Peer Review