import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api'

export default function Todos() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [editing, setEditing] = useState(null)
  const [editValue, setEditValue] = useState('')

  async function load() {
    const data = await fetchTodos()
    setTodos(data)
  }

  useEffect(() => { load() }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!input.trim()) return
    const t = await createTodo(input.trim())
    setInput('')
    setTodos((s) => [t, ...s])
  }

  async function handleToggle(todo) {
    const updated = await updateTodo(todo._id, { completed: !todo.completed })
    setTodos((s) => s.map((t) => (t._id === updated._id ? updated : t)))
  }

  async function handleDelete(id) {
    await deleteTodo(id)
    setTodos((s) => s.filter((t) => t._id !== id))
  }

  async function startEdit(t) {
    setEditing(t._id)
    setEditValue(t.title)
  }

  async function submitEdit(id) {
    const updated = await updateTodo(id, { title: editValue })
    setTodos((s) => s.map((t) => (t._id === updated._id ? updated : t)))
    setEditing(null)
    setEditValue('')
  }

  return (
    <div>
      <form onSubmit={handleAdd} style={{ marginBottom: 12 }}>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
        {todos.map((t) => (
          <li key={t._id} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
            <input type="checkbox" checked={t.completed} onChange={() => handleToggle(t)} />
            {editing === t._id ? (
              <>
                <input value={editValue} onChange={(e)=>setEditValue(e.target.value)} />
                <button onClick={() => submitEdit(t._id)}>Save</button>
                <button onClick={() => setEditing(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</span>
                <button onClick={() => startEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
