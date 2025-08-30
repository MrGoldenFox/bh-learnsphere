import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Analytics(){
  const [a,setA] = useState(null)
  useEffect(()=>{ api('/analytics/instructor').then(setA) },[])
  if(!a) return <p>Loading...</p>
  const bars = [
    { label:'My courses', value: a.myCourses },
    { label:'Enrollments', value: a.enrolls },
    { label:'Quiz attempts', value: a.attempts }
  ]
  const max = Math.max(...bars.map(b=>b.value), 1)
  return (
    <div className="grid gap-6">
      {bars.map(b => (
        <div key={b.label} className="card">
          <div className="flex justify-between text-sm mb-1"><span>{b.label}</span><span>{b.value}</span></div>
          <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded"><div className="h-2 bg-indigo-600 rounded" style={{width: `${(b.value/max)*100}%`}}/></div>
        </div>
      ))}
    </div>
  )
}
