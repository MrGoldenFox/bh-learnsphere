import React, { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

const URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

export default function Chat(){
  const socketRef = useRef(null)
  const [messages,setMessages] = useState([])
  const [text,setText] = useState('')

  useEffect(()=>{
    const s = io(URL, { transports: ['websocket'] })
    socketRef.current = s
    s.on('chat:message', (payload)=> setMessages(m=>[...m, payload]))
    return ()=> s.disconnect()
  },[])

  function send(){
    if(!text.trim()) return
    socketRef.current?.emit('chat:message', text.trim())
    setText('')
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-semibold mb-3">Live Chat (demo)</h2>
      <div className="border rounded-xl p-3 h-64 overflow-auto mb-3 bg-white dark:bg-neutral-900">
        {messages.length === 0 && <p className="text-neutral-500 text-sm">Нет сообщений — напишите первое.</p>}
        {messages.map((m,i)=>(<div key={i} className="text-sm"><span className="text-neutral-500">{new Date(m.ts).toLocaleTimeString()}</span> — {m.msg}</div>))}
      </div>
      <div className="flex gap-2">
        <input className="input" value={text} onChange={e=>setText(e.target.value)} placeholder="Type message" />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  )
}
