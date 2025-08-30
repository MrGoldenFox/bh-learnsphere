const API = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export function getToken(){ return localStorage.getItem('token') }
export function setToken(t){ localStorage.setItem('token', t) }

export async function api(path, { method='GET', body, auth=true } = {}){
  const headers = { 'Content-Type':'application/json' }
  if(auth && getToken()) headers['Authorization'] = 'Bearer ' + getToken()
  const res = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined })
  const text = await res.text()
  if(!res.ok){
    try { const j = JSON.parse(text); throw new Error(j.error || text) } catch { throw new Error(text || 'Request failed') }
  }
  try { return JSON.parse(text) } catch { return text }
}
