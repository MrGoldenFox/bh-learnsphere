import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, setToken } from '../api'

export default function Login(){
  const [email,setEmail] = useState('student@demo.com')
  const [password,setPassword] = useState('Pass123!')
  const [err,setErr] = useState('')
  const nav = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setErr('')
    try{
      const res = await api('/auth/login', { method:'POST', auth:false, body:{ email, password } })
      setToken(res.token)
      nav('/dashboard')
    }catch(e){ setErr(e.message || 'Login failed') }
  }
  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <button className="btn w-full">Sign in</button>
        {err && <p className="text-red-600 text-sm">{err}</p>}
      </form>
    </div>
  )
}
