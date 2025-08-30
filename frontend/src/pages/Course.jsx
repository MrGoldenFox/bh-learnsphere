import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api'

export default function Course(){
  const { id } = useParams()
  const [data,setData] = useState(null)
  const [msg,setMsg] = useState('')
  const [quizzes,setQuizzes] = useState([])

  useEffect(()=>{
    api('/courses/'+id).then(setData)
    api('/quizzes/by-course/'+id).then(setQuizzes).catch(()=>{})
  },[id])

  async function enroll(){
    try{
      await api('/courses/'+id+'/enroll', { method:'POST' })
      setMsg('Enrolled!')
    }catch(e){ setMsg(e.message || 'Login first or already enrolled.') }
  }

  if(!data) return <p>Loading...</p>
  return (
    <div className="card">
      <h2 className="text-2xl font-bold">{data.course.title}</h2>
      <p className="text-neutral-600 dark:text-neutral-300 mb-3">{data.course.desc}</p>
      <button onClick={enroll} className="btn">Enroll</button> <span className="text-sm">{msg}</span>

      <h3 className="mt-6 font-semibold">Lessons</h3>
      <ol className="list-decimal pl-6 space-y-1">
        {data.lessons.map(l => <li key={l._id}>{l.title}</li>)}
      </ol>

      <div className="mt-6">
        <h3 className="font-semibold mb-1">Quizzes</h3>
        {quizzes.length === 0 ? (
          <p className="text-sm text-neutral-500">Нет квизов для курса.</p>
        ) : (
          <ul className="list-disc pl-6 space-y-1">
            {quizzes.map(q => (
              <li key={q._id}>
                <Link className="link" to={'/quizzes/'+q._id}>{q.title}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
