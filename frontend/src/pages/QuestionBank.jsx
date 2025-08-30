import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function QuestionBank(){
  const [list,setList] = useState([])
  const [stem,setStem] = useState('')
  const [type,setType] = useState('mcq')
  const [options,setOptions] = useState('A;B;C;D')
  const [answer,setAnswer] = useState('0')
  const [tags,setTags] = useState('general')

  async function load(){ setList(await api('/bank')) }
  useEffect(()=>{ load() },[])

  async function add(){
    const body = { type, stem, tags: tags.split(',').map(s=>s.trim()) }
    if(type==='mcq'){ body.options = options.split(';'); body.answer = parseInt(answer,10)||0 }
    if(type==='tf'){ body.options=[]; body.answer = (answer==='true' || answer==='1') }
    if(type==='short'){ body.options=[]; body.answer = answer }
    await api('/bank', { method:'POST', body })
    setStem(''); setOptions('A;B;C;D'); setAnswer('0'); setTags('general'); await load()
  }

  return (
    <div className="grid gap-6">
      <div className="card">
        <h3 className="font-semibold mb-2">Add Question</h3>
        <div className="grid gap-2 md:grid-cols-2">
          <select className="input" value={type} onChange={e=>setType(e.target.value)}>
            <option value="mcq">MCQ</option>
            <option value="tf">True/False</option>
            <option value="short">Short Answer</option>
          </select>
          <input className="input" value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags (comma-separated)" />
        </div>
        <input className="input mt-2" value={stem} onChange={e=>setStem(e.target.value)} placeholder="Question text" />
        {type==='mcq' && <>
          <input className="input mt-2" value={options} onChange={e=>setOptions(e.target.value)} placeholder="Options split by ;" />
          <input className="input mt-2" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Correct option index (0-based)" />
        </>}
        {type==='tf' && <input className="input mt-2" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="true/false" />}
        {type==='short' && <input className="input mt-2" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Expected keyword (optional)" />}
        <button className="btn mt-3" onClick={add}>Create</button>
      </div>

      <div className="grid gap-3">
        {list.map(q => (
          <div key={q._id} className="card">
            <div className="text-sm text-neutral-500">{q.type.toUpperCase()} — {(q.tags||[]).join(', ')}</div>
            <div className="font-medium">{q.stem}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
