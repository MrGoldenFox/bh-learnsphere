import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function InstructorDashboard(){
  const [list,setList] = useState([])
  const [title,setTitle] = useState('')
  const [desc,setDesc] = useState('')
  const nav = useNavigate()

  async function load(){ setList(await api('/instructor/courses')) }
  useEffect(()=>{ load() },[])

  async function create(){
    const c = await api('/instructor/courses', { method:'POST', body:{ title, desc } })
    setTitle(''); setDesc(''); await load()
    nav('/instructor/course/' + c._id)
  }
  return (
    <div className="grid gap-6">
      <div className="card">
        <h3 className="font-semibold mb-2">Create Course</h3>
        <div className="grid gap-2 md:grid-cols-2">
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Course title" />
          <input className="input" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Short description" />
        </div>
        <button className="btn mt-3" onClick={create}>Create</button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {list.map(c => (
          <div key={c._id} className="card">
            <h4 className="text-lg font-semibold mb-2">{c.title}</h4>
            <Link to={'/instructor/course/'+c._id} className="btn">Edit</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
