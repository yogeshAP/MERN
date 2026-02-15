import React, { useEffect, useState } from 'react'
import { fetchBills, createBill, deleteBill } from '../api'

export default function Bills() {
  const [bills, setBills] = useState([])
  const [form, setForm] = useState({ billType: 'sale', itemName: '', totalAmount: '', partyName: '', notes: '' })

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
    const bill = await createBill({
      ...form,
      totalAmount: parseFloat(form.totalAmount),
      grandTotal: parseFloat(form.totalAmount),
    })
    setBills([bill, ...bills])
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
        <button type="submit">Create Bill</button>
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
            <tr key={b._id}>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.billNumber}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.billType}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.partyName}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>${b.grandTotal}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>{b.paymentStatus}</td>
              <td style={{ padding: 8, border: '1px solid #ddd' }}>
                <button onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
