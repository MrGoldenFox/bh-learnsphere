import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api'

export default function Quiz(){
  const { id } = useParams()
  const [quiz,setQuiz] = useState(null)
  const [ans,setAns] = useState([])
  const [res,setRes] = useState(null)

  useEffect(()=>{
    // For demo, fetch the first quiz by ID if "placeholder"
    async function load(){
      if(id === 'placeholder'){
        const list = await fetch(import.meta.env.VITE_API_URL + '/courses').then(r=>r.json())
        const courseId = list.find(c=>c.slug==='js-fundamentals')._id
        const q = await fetch(import.meta.env.VITE_API_URL + '/quizzes') // not implemented
      }
    }
    // Instead, ask user to paste quiz id in URL when available.
  },[id])

  async function fetchQuiz(){
    const qid = prompt('Enter Quiz ID (seeded JS Basics Quiz):')
    if(!qid) return
    const data = await api('/quizzes/'+qid)
    setQuiz(data)
    setAns(new Array(data.questions.length).fill(null))
  }

  async function submit(){
    const data = await api('/quizzes/'+quiz._id+'/attempt', { method:'POST', body:{ answers: ans } })
    setRes(data)
  }

  return (
    <div>
      <h2>Quiz</h2>
      <button onClick={fetchQuiz}>Load Seeded Quiz</button>
      {quiz && (
        <div>
          <h3>{quiz.title}</h3>
          {quiz.questions.map((q,i)=>(
            <div key={q._id} style={{padding:8, border:'1px solid #ddd', margin:'8px 0'}}>
              <p><b>Q{i+1}.</b> {q.stem}</p>
              {q.type==='mcq' && q.options.map((o,idx)=>(
                <label key={idx} style={{display:'block'}}>
                  <input type="radio" name={'q'+i} onChange={()=>{
                    const copy=[...ans]; copy[i]=idx; setAns(copy)
                  }} /> {o}
                </label>
              ))}
              {q.type==='tf' && (
                <div>
                  <label><input type="radio" name={'q'+i} onChange={()=>{ const copy=[...ans]; copy[i]=true; setAns(copy) }} /> True</label>
                  <label style={{marginLeft:8}}><input type="radio" name={'q'+i} onChange={()=>{ const copy=[...ans]; copy[i]=false; setAns(copy) }} /> False</label>
                </div>
              )}
              {q.type==='short' && (
                <input onChange={e=>{ const copy=[...ans]; copy[i]=e.target.value; setAns(copy) }} placeholder="Your answer" />
              )}
            </div>
          ))}
          <button onClick={submit}>Submit</button>
        </div>
      )}
      {res && <p>Score: {res.score}/{res.max} — {res.feedback.join(' | ')}</p>}
    </div>
  )
}
