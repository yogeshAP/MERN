import React, { useEffect, useState } from 'react'
import { fetchBills, createBill, updateBill, deleteBill } from '../api'

export default function Bills() {
  const [bills, setBills] = useState([])
  const [form, setForm] = useState({ billType: 'sale', itemName: '', totalAmount: '', partyName: '', notes: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    loadBills()
  }, [])

  async function loadBills() {
    const data = await fetchBills()
    setBills(data)
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!form.itemName || !form.totalAmount || !form.partyName) return
    
    const payload = {
      ...form,
      totalAmount: parseFloat(form.totalAmount),
      grandTotal: parseFloat(form.totalAmount),
    }
    
    if (editing) {
      const updatedBill = await updateBill(editing, payload)
      setBills(bills.map((b) => (b._id === editing ? updatedBill : b)))
      setEditing(null)
    } else {
      const bill = await createBill(payload)
      setBills([bill, ...bills])
    }
    setForm({ billType: 'sale', itemName: '', totalAmount: '', partyName: '', notes: '' })
  }

  function handleEdit(bill) {
    setEditing(bill._id)
    setForm({ billType: bill.billType, itemName: bill.itemName, totalAmount: bill.totalAmount, partyName: bill.partyName, notes: bill.notes })
  }

  function handleCancel() {
    setEditing(null)
    setForm({ billType: 'sale', itemName: '', totalAmount: '', partyName: '', notes: '' })
  }

  async function handleDelete(id) {
    await deleteBill(id)
    setBills(bills.filter((b) => b._id !== id))
  }

  return (
    <div>
      <h2>Billing Management</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 20, padding: 16, border: '1px solid #ddd' }}>
        <select value={form.billType} onChange={(e) => setForm({ ...form, billType: e.target.value })}>
          <option value="sale">Sale</option>
          <option value="purchase">Purchase</option>
          <option value="spare_parts">Spare Parts</option>
        </select>
        <input placeholder="Item Name" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} />
        <input placeholder="Total Amount" type="number" value={form.totalAmount} onChange={(e) => setForm({ ...form, totalAmount: e.target.value })} />
        <input placeholder="Party Name" value={form.partyName} onChange={(e) => setForm({ ...form, partyName: e.target.value })} />
        <input placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">{editing ? 'Update Bill' : 'Create Bill'}</button>
        {editing && <button type="button" onClick={handleCancel} style={{ marginLeft: 8 }}>Cancel</button>}
      </form>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Bill #</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Type</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Party</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Amount</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: 8, border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((b) => (
            <tr key={b._id} style={{ backgroundColor: editing === b._id ? '#ffffcc' : 'transparent' }}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.billNumber}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.billType}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.partyName}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${b.grandTotal}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.paymentStatus}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(b)} style={{ marginRight: 8 }}>Edit</button>
                <button onClick={() => handleDelete(b._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
