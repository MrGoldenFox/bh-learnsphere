import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

export default function Courses(){
  const [courses,setCourses] = useState([])
  useEffect(()=>{ api('/courses').then(setCourses) },[])
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {courses.map(c => (
        <div key={c._id} className="card">
          <h3 className="text-lg font-semibold">{c.title}</h3>
          <p className="text-sm text-neutral-500 mb-2">{(c.tags||[]).join(', ')}</p>
          <Link to={'/courses/' + c._id} className="btn">Open</Link>
        </div>
      ))}
    </div>
  )
}
