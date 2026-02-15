import React, { useEffect, useState } from 'react'
import { fetchSpareParts, createSparePart, deleteSparePart } from '../api'

export default function SpareParts() {
  const [spareParts, setSpareParts] = useState([])
  const [form, setForm] = useState({ name: '', part_code: '', category: '', price: '', quantity: '', supplier: '' })

  useEffect(() => {
    loadSpareParts()
  }, [])

  async function loadSpareParts() {
    const data = await fetchSpareParts()
    setSpareParts(data)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.name || !form.price) return
    const sparePart = await createSparePart({ ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) || 0 })
    setSpareParts([sparePart, ...spareParts])
    setForm({ name: '', part_code: '', category: '', price: '', quantity: '', supplier: '' })
  }

  async function handleDelete(id) {
    await deleteSparePart(id)
    setSpareParts(spareParts.filter((p) => p._id !== id))
  }

  return (
    <div>
      <h2>Spare Parts Management</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 20, padding: 16, border: '1px solid #ddd' }}>
        <input placeholder="Part Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Part Code" value={form.part_code} onChange={(e) => setForm({ ...form, part_code: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        <input placeholder="Supplier" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
        <button type="submit">Add Spare Part</button>
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Code</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Category</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Price</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {spareParts.map((p) => (
            <tr key={p._id}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.name}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.part_code}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.category}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${p.price}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
