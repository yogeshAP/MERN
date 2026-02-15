import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Tractors from './pages/Tractors'
import Sales from './pages/Sales'
import Purchases from './pages/Purchases'
import SpareParts from './pages/SpareParts'
import Bills from './pages/Bills'
import Todos from './Todos'

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <nav style={{ width: 200, backgroundColor: '#f5f5f5', padding: 20, borderRight: '1px solid #ddd' }}>
          <h2>Showroom Management</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link to="/" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Dashboard</Link></li>
            <li><Link to="/tractors" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Tractors</Link></li>
            <li><Link to="/sales" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Sales</Link></li>
            <li><Link to="/purchases" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Purchases</Link></li>
            <li><Link to="/spare-parts" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Spare Parts</Link></li>
            <li><Link to="/bills" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Bills</Link></li>
            <li><Link to="/todos" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Todos</Link></li>
          </ul>
        </nav>

        {/* Main Content */}
        <main style={{ flex: 1, padding: 20 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tractors" element={<Tractors />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/spare-parts" element={<SpareParts />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/todos" element={<Todos />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
