import React, { useEffect, useState } from 'react'
import { fetchPurchases, createPurchase, updatePurchase, deletePurchase, fetchTractors } from '../api'

export default function Purchases() {
  const [purchases, setPurchases] = useState([])
  const [tractors, setTractors] = useState([])
  const [form, setForm] = useState({ tractorId: '', quantity: '', costPerUnit: '', supplierName: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const [purchasesData, tractorsData] = await Promise.all([fetchPurchases(), fetchTractors()])
    setPurchases(purchasesData)
    setTractors(tractorsData)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.tractorId || !form.quantity || !form.costPerUnit || !form.supplierName) return
    
    const totalCost = parseInt(form.quantity) * parseFloat(form.costPerUnit)
    const payload = {
      ...form,
      quantity: parseInt(form.quantity),
      costPerUnit: parseFloat(form.costPerUnit),
      totalCost,
    }
    
    if (editing) {
      const updatedPurchase = await updatePurchase(editing, payload)
      setPurchases(purchases.map((p) => (p._id === editing ? updatedPurchase : p)))
      setEditing(null)
    } else {
      const purchase = await createPurchase(payload)
      setPurchases([purchase, ...purchases])
    }
    setForm({ tractorId: '', quantity: '', costPerUnit: '', supplierName: '' })
  }

  function handleEdit(purchase) {
    setEditing(purchase._id)
    setForm({ tractorId: purchase.tractorId, quantity: purchase.quantity, costPerUnit: purchase.costPerUnit, supplierName: purchase.supplierName })
  }

  function handleCancel() {
    setEditing(null)
    setForm({ tractorId: '', quantity: '', costPerUnit: '', supplierName: '' })
  }

  async function handleDelete(id) {
    await deletePurchase(id)
    setPurchases(purchases.filter((p) => p._id !== id))
  }

  return (
    <div>
      <h2>Purchase Management</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 20, padding: 16, border: '1px solid #ddd' }}>
        <select value={form.tractorId} onChange={(e) => setForm({ ...form, tractorId: e.target.value })}>
          <option value="">Select Tractor</option>
          {tractors.map((t) => (
            <option key={t._id} value={t._id}>{t.model}</option>
          ))}
        </select>
        <input placeholder="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        <input placeholder="Cost per Unit" type="number" value={form.costPerUnit} onChange={(e) => setForm({ ...form, costPerUnit: e.target.value })} />
        <input placeholder="Supplier Name" value={form.supplierName} onChange={(e) => setForm({ ...form, supplierName: e.target.value })} />
        <button type="submit">{editing ? 'Update Purchase' : 'Add Purchase'}</button>
        {editing && <button type="button" onClick={handleCancel} style={{ marginLeft: 8 }}>Cancel</button>}
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Supplier</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Quantity</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Total Cost</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((p) => (
            <tr key={p._id} style={{ backgroundColor: editing === p._id ? '#ffffcc' : 'transparent' }}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.supplierName}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.quantity}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${p.totalCost}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{p.paymentStatus}</td>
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
