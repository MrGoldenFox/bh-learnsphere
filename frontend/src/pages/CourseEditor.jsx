import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api'

export default function CourseEditor(){
  const { id } = useParams()
  const [course,setCourse] = useState(null)
  const [title,setTitle] = useState('')
  const [content,setContent] = useState('')
  const [url,setUrl] = useState('')

  useEffect(()=>{ api('/courses/'+id).then(d=>setCourse(d.course)) },[id])

  async function addLesson(){
    await api('/instructor/courses/'+id+'/lessons', { method:'POST', body:{ title, content, videoUrl:url } })
    setTitle(''); setContent(''); setUrl('')
    alert('Lesson added (refresh course page to see it)')
  }

  if(!course) return <p>Loading...</p>
  return (
    <div className="grid gap-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-2">Edit: {course.title}</h2>
        <p className="text-sm text-neutral-500">Course ID: {course._id}</p>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Add Lesson</h3>
        <div className="grid gap-2">
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Lesson title" />
          <input className="input" value={url} onChange={e=>setUrl(e.target.value)} placeholder="Video URL (optional)" />
          <textarea className="input" value={content} onChange={e=>setContent(e.target.value)} placeholder="Content (markdown/plain)"></textarea>
        </div>
        <button className="btn mt-3" onClick={addLesson}>Add</button>
      </div>
    </div>
  )
}
