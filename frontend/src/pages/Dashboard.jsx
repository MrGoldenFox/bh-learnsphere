import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Dashboard(){
  const [me,setMe] = useState(null)
  const [enrolls,setEnrolls] = useState([])
  useEffect(()=>{
    api('/me/profile').then(setMe).catch(()=>{})
    api('/me/enrollments').then(setEnrolls).catch(()=>{})
  },[])
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card">
        <h3 className="text-xl font-semibold mb-2">Profile</h3>
        {me ? <p>Hello, <b>{me.name}</b> — role: <b>{me.role}</b></p> : <p className="text-neutral-500">Not logged in.</p>}
      </div>
      <div className="card">
        <h3 className="text-xl font-semibold mb-2">My Enrollments</h3>
        <ul className="list-disc pl-6 space-y-1">
          {enrolls.map(e => <li key={e._id}>{e.courseId?.title || 'Course'} (progress {e.progress}%)</li>)}
        </ul>
      </div>
      <div className="card mt-6">
        <h3 className="text-xl font-semibold mb-2">Recommended for you</h3>
        <Recos />
      </div>
    </div>
  )
}

function Recos(){
  const [items,setItems] = React.useState([])
  React.useEffect(()=>{ api('/recommendations').then(setItems).catch(()=>{}) },[])
  if(items.length===0) return <p className="text-neutral-500 text-sm">Нет рекомендаций пока.</p>
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {items.map(c => <div key={c._id} className="card"><div className="font-medium">{c.title}</div><div className="text-sm text-neutral-500">{(c.tags||[]).join(', ')}</div></div>)}
    </div>
  )
}
