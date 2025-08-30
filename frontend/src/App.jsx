import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import InstructorDashboard from './pages/InstructorDashboard'
import CourseEditor from './pages/CourseEditor'
import QuestionBank from './pages/QuestionBank'
import QuizBuilder from './pages/QuizBuilder'
import Analytics from './pages/Analytics'
import Courses from './pages/Courses'
import Course from './pages/Course'
import Quiz from './pages/Quiz'
import Chat from './pages/Chat'
import { api } from './api'

export default function App(){
  const [me,setMe] = React.useState(null)
  React.useEffect(()=>{ api('/me/profile').then(setMe).catch(()=>{}) },[])
  const role = me?.role

  return (
    <div className="min-h-screen">
      <header className="border-b bg-white/80 dark:bg-neutral-900/80 backdrop-blur sticky top-0">
        <div className="container py-3 flex items-center gap-6">
          <Link to="/" className="font-bold text-xl">BH LearnSphere</Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link className="link" to="/courses">Courses</Link>
            <Link className="link" to="/dashboard">Dashboard</Link>
            {role==='admin' && <Link className="link" to="/admin">Admin</Link>}
            {(role==='instructor' || role==='admin') && <>
              <Link className="link" to="/instructor">Instructor</Link>
              <Link className="link" to="/bank">Question Bank</Link>
              <Link className="link" to="/quiz-builder">Quiz Builder</Link>
              <Link className="link" to="/analytics">Analytics</Link>
            </>}
            <Link className="link" to="/chat">Chat</Link>
          </nav>
          <Link to="/login" className="link ml-auto">{me ? me.email : 'Login'}</Link>
        </div>
      </header>
      <main className="container py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<Course />} />
          <Route path="/quizzes/:id" element={<Quiz />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/instructor" element={<InstructorDashboard />} />
          <Route path="/instructor/course/:id" element={<CourseEditor />} />
          <Route path="/bank" element={<QuestionBank />} />
          <Route path="/quiz-builder" element={<QuizBuilder />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer className="border-t py-6 text-center text-sm text-neutral-500">© {new Date().getFullYear()} BH LearnSphere</footer>
    </div>
  )
}
