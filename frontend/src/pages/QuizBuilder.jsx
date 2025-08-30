import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function QuizBuilder(){
  const [courseId,setCourseId] = useState('')
  const [title,setTitle] = useState('New Quiz')
  const [allQ,setAllQ] = useState([])
  const [selected,setSelected] = useState([])

  useEffect(()=>{ api('/bank').then(setAllQ) },[])

  function toggle(id){
    setSelected(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id])
  }

  async function create(){
    if(!courseId || selected.length===0) return alert('Pick a course and at least 1 question')
    const qz = await api('/quizzes', { method:'POST', body:{ courseId, title, questionIds: selected } })
    alert('Quiz created: ' + qz._id)
  }

  return (
    <div className="grid gap-6">
      <div className="card">
        <h3 className="font-semibold mb-2">Create Quiz</h3>
        <input className="input" value={courseId} onChange={e=>setCourseId(e.target.value)} placeholder="Course ID" />
        <input className="input mt-2" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Quiz title" />
        <button className="btn mt-3" onClick={create}>Create</button>
      </div>
      <div className="grid gap-2">
        {allQ.map(q => (
          <label key={q._id} className="card flex items-start gap-3">
            <input type="checkbox" checked={selected.includes(q._id)} onChange={()=>toggle(q._id)} />
            <div>
              <div className="text-sm text-neutral-500">{q.type.toUpperCase()}</div>
              <div>{q.stem}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}
