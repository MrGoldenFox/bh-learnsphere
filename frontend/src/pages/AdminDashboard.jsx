import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function AdminDashboard(){
  const [stats,setStats] = useState(null)
  useEffect(()=>{ api('/analytics/admin').then(setStats) },[])
  if(!stats) return <p>Loading...</p>
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {Object.entries(stats).map(([k,v])=> (
        <div key={k} className="card text-center">
          <div className="text-3xl font-bold">{v}</div>
          <div className="text-sm text-neutral-500">{k}</div>
        </div>
      ))}
    </div>
  )
}
