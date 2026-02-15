import React, { useEffect, useState } from 'react'
import { fetchTractors, createTractor, updateTractor, deleteTractor } from '../api'

export default function Tractors() {
  const [tractors, setTractors] = useState([])
  const [form, setForm] = useState({ model: '', manufacturer: '', price: '', specifications: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    loadTractors()
  }, [])

  async function loadTractors() {
    const data = await fetchTractors()
    setTractors(data)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.model || !form.manufacturer || !form.price) return
    const tractor = await createTractor({ ...form, price: parseFloat(form.price) })
    setTractors([tractor, ...tractors])
    setForm({ model: '', manufacturer: '', price: '', specifications: '' })
  }

  async function handleDelete(id) {
    await deleteTractor(id)
    setTractors(tractors.filter((t) => t._id !== id))
  }

  return (
    <div>
      <h2>Tractor Management</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 20, padding: 16, border: '1px solid #ddd' }}>
        <input placeholder="Model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
        <input placeholder="Manufacturer" value={form.manufacturer} onChange={(e) => setForm({ ...form, manufacturer: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Specifications" value={form.specifications} onChange={(e) => setForm({ ...form, specifications: e.target.value })} />
        <button type="submit">Add Tractor</button>
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Model</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Manufacturer</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Price</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tractors.map((t) => (
            <tr key={t._id}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{t.model}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{t.manufacturer}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${t.price}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{t.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleDelete(t._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
