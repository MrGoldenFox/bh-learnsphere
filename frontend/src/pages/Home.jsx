import React from 'react'

export default function Home(){
  return (
    <div className="card">
      <h1 className="text-3xl font-bold mb-2">BH LearnSphere (Demo)</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-4">MERN LMS: авторизация, курсы, зачисление, квизы, чат.</p>
      <ul className="space-y-1 text-sm">
        <li>Admin: <b>mrgoldenfoxnear@gmail.com</b> / <code>admin</code></li>
        <li>Instructor: <b>instructor@demo.com</b> / <code>Pass123!</code></li>
        <li>Student: <b>student@demo.com</b> / <code>Pass123!</code></li>
      </ul>
    </div>
  )
}
