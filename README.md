# BH LearnSphere (Full Project)

**Stack:** MERN (MongoDB, Express, React, Node) + Tailwind + Socket.IO  
**Roles:** admin / instructor / student

## Run Locally
### Backend
```bash
cd backend
npm install
npm run seed   # creates admin/instructor/student in Mongo Atlas
npm run dev    # http://localhost:4000  (also Socket.IO)
```
> .env уже прописан на ваш Atlas URI.

### Frontend
```bash
cd frontend
npm install
npm run dev    # http://localhost:5173
```

## Default Accounts
- Admin: mrgoldenfoxnear@gmail.com / admin
- Instructor: instructor@demo.com / Pass123!
- Student: student@demo.com / Pass123!

## Features
- Role-based dashboards
- Course & Lesson editor (instructor)
- Question Bank (CRUD) + Quiz Builder
- Auto-grading (MCQ/True/False), short-answer -> manual review
- Analytics (admin/instructor)
- AI recommendations (rule-based)
- Live Chat + Q&A (threads/messages)

## API Documentation
- `deliverables/openapi.yaml` (OpenAPI 3.0)
- `deliverables/postman_collection.json`

## Reports
- `deliverables/Project_Report.md`
- `deliverables/AI_Recommender_Logic.md`
- `deliverables/Presentation.md`

## Deploy (example)
- Backend: Render (env: `MONGODB_URI`, `CORS_ORIGIN=https://<frontend>`)
- Frontend: Netlify/Vercel (env: `VITE_API_URL`, `VITE_SOCKET_URL`)