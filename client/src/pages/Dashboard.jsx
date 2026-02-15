import React, { useEffect, useState } from 'react'
import { fetchTractors, fetchSales, fetchPurchases, fetchSpareParts, fetchBills } from '../api'

export default function Dashboard() {
  const [stats, setStats] = useState({ tractors: 0, sales: 0, purchases: 0, spareParts: 0, totalBills: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const [tractors, sales, purchases, spareParts, bills] = await Promise.all([
          fetchTractors(),
          fetchSales(),
          fetchPurchases(),
          fetchSpareParts(),
          fetchBills(),
        ])
        setStats({
          tractors: tractors.length,
          sales: sales.length,
          purchases: purchases.length,
          spareParts: spareParts.length,
          totalBills: bills.length,
        })
      } catch (err) {
        console.error('Failed to load stats:', err)
      }
      setLoading(false)
    }
    loadStats()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <Card title="Tractors" value={stats.tractors} />
        <Card title="Sales" value={stats.sales} />
        <Card title="Purchases" value={stats.purchases} />
        <Card title="Spare Parts" value={stats.spareParts} />
        <Card title="Bills" value={stats.totalBills} />
      </div>
    </div>
  )
}

function Card({ title, value }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, textAlign: 'center' }}>
      <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
      <p style={{ fontSize: 28, fontWeight: 'bold', margin: 0 }}>{value}</p>
    </div>
  )
}
