import React, { useEffect, useState } from 'react'
import { fetchSales, createSale, updateSale, deleteSale, fetchTractors } from '../api'

export default function Sales() {
  const [sales, setSales] = useState([])
  const [tractors, setTractors] = useState([])
  const [form, setForm] = useState({ tractorId: '', quantity: '', pricePerUnit: '', customerName: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const [salesData, tractorsData] = await Promise.all([fetchSales(), fetchTractors()])
    setSales(salesData)
    setTractors(tractorsData)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.tractorId || !form.quantity || !form.pricePerUnit || !form.customerName) return
    
    const totalPrice = parseInt(form.quantity) * parseFloat(form.pricePerUnit)
    const payload = {
      ...form,
      quantity: parseInt(form.quantity),
      pricePerUnit: parseFloat(form.pricePerUnit),
      totalPrice,
    }
    
    if (editing) {
      const updatedSale = await updateSale(editing, payload)
      setSales(sales.map((s) => (s._id === editing ? updatedSale : s)))
      setEditing(null)
    } else {
      const sale = await createSale(payload)
      setSales([sale, ...sales])
    }
    setForm({ tractorId: '', quantity: '', pricePerUnit: '', customerName: '' })
  }

  function handleEdit(sale) {
    setEditing(sale._id)
    setForm({ tractorId: sale.tractorId, quantity: sale.quantity, pricePerUnit: sale.pricePerUnit, customerName: sale.customerName })
  }

  function handleCancel() {
    setEditing(null)
    setForm({ tractorId: '', quantity: '', pricePerUnit: '', customerName: '' })
  }

  async function handleDelete(id) {
    await deleteSale(id)
    setSales(sales.filter((s) => s._id !== id))
  }

  return (
    <div>
      <h2>Sales Management</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 20, padding: 16, border: '1px solid #ddd' }}>
        <select value={form.tractorId} onChange={(e) => setForm({ ...form, tractorId: e.target.value })}>
          <option value="">Select Tractor</option>
          {tractors.map((t) => (
            <option key={t._id} value={t._id}>{t.model}</option>
          ))}
        </select>
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        <input placeholder="Price per Unit" type="number" value={form.pricePerUnit} onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })} />
        <input placeholder="Customer Name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
        <button type="submit">{editing ? 'Update Sale' : 'Add Sale'}</button>
        {editing && <button type="button" onClick={handleCancel} style={{ marginLeft: 8 }}>Cancel</button>}
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Customer</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Total</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s._id} style={{ backgroundColor: editing === s._id ? '#ffffcc' : 'transparent' }}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{s.customerName}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{s.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${s.totalPrice}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{s.paymentStatus}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(s)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => handleDelete(s._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
