import React, { useEffect, useState } from 'react'
import { fetchSpareParts, createSparePart, updateSparePart, deleteSparePart } from '../api'

export default function SpareParts() {
  const [spareParts, setSpareParts] = useState([])
  const [form, setForm] = useState({ name: '', part_code: '', category: '', price: '', quantity: '', supplier: '' })
  const [editing, setEditing] = useState(null)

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
    
    const payload = { ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) || 0 }
    
    if (editing) {
      const updatedPart = await updateSparePart(editing, payload)
      setSpareParts(spareParts.map((p) => (p._id === editing ? updatedPart : p)))
      setEditing(null)
    } else {
      const sparePart = await createSparePart(payload)
      setSpareParts([sparePart, ...spareParts])
    }
    setForm({ name: '', part_code: '', category: '', price: '', quantity: '', supplier: '' })
  }

  function handleEdit(part) {
    setEditing(part._id)
    setForm({ name: part.name, part_code: part.part_code, category: part.category, price: part.price, quantity: part.quantity, supplier: part.supplier })
  }

  function handleCancel() {
    setEditing(null)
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
        <button type="submit">{editing ? 'Update Spare Part' : 'Add Spare Part'}</button>
        {editing && <button type="button" onClick={handleCancel} style={{ marginLeft: 8 }}>Cancel</button>}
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
            <tr key={p._id} style={{ backgroundColor: editing === p._id ? '#ffffcc' : 'transparent' }}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.name}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.part_code}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.category}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${p.price}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(p)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => handleDelete(p._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
