# BH LearnSphere — Project Report

**Date:** 2025-08-30

## 1. Overview
BH LearnSphere — LMS на MERN-стеке (MongoDB, Express, React, Node) с ролями Admin/Instructor/Student, квизами, аналитикой, рекомендациями и лайв-коммуникациями.

## 2. Architecture
- **Frontend:** React + Vite + Tailwind, Socket.IO client.
- **Backend:** Node.js (Express), JWT, Mongoose, Socket.IO.
- **Database:** MongoDB (Atlas).
- **Real-time:** Socket.IO (WS + fallback).
- **AI/ML:** Rule-based рекомендации (Jaccard по тегам + популярность).
- **Deployment:** Netlify (FE) + Render (BE).

## 3. Core Modules
1. **Auth & Roles** — регистрация/логин, роли Admin/Instructor/Student.
2. **Course & Content Management** — создание курса, уроки (видео/контент).
3. **Assessments & Quizzing** — Question Bank, Quiz Builder, Auto-grading (MCQ/TF; short-answer = ручная проверка).
4. **Collaboration & Communication** — Live Chat и Q&A threads.
5. **Analytics** — админ/инструктор метрики.
6. **AI Recommendations** — персональные рекомендации по курсам.

## 4. API Documentation
См. `openapi.yaml` и `postman_collection.json`.

## 5. Data Models (ключевые)
- User (role)
- Course, Lesson
- Enrollment
- Question, Quiz, Attempt
- Review (опционально), Event (аналитика)
- Thread, Message (Q&A)

## 6. AI Recommendation Logic (кратко)
- Формируем множество тегов курсов пользователя.
- Для каждого опубликованного курса — считаем **Jaccard(A,B)** между интересами пользователя и тегами курса.
- Итоговый скор: `score = 0.7 * jaccard + 0.3 * popularity` (нормированная популярность по кол-ву зачислений).  
Подробности — в `AI_Recommender_Logic.md`.

## 7. How to Run
- Backend: `npm install && npm run seed && npm run dev`
- Frontend: `npm install && npm run dev`

## 8. Testing / Demo Script
1. Войти под Instructor → создать курс → добавить урок.
2. Создать вопросы в Bank → собрать квиз → открыть страницу курса → пройти квиз.
3. Зайти как Student → enroll → пройти квиз → посмотреть рекомендации.
4. Открыть `/analytics` под Instructor → метрики обновились.
5. Открыть `/admin` под Admin → сводные показатели.
6. Открыть `/chat` в двух окнах → live-сообщения.

## 9. Future Work
- Drip content, Peer Review (rubrics), Payments (Stripe), OAuth, Proctoring-lite, S3/Supabase.