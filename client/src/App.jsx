import React, { useContext } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Tractors from './pages/Tractors'
import Sales from './pages/Sales'
import Purchases from './pages/Purchases'
import SpareParts from './pages/SpareParts'
import Bills from './pages/Bills'
import Todos from './Todos'

export default function App() {
  const { token, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  if (!token) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Login />} />
      </Routes>
    )
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <nav style={{ width: 200, backgroundColor: '#f5f5f5', padding: 20, borderRight: '1px solid #ddd', overflowY: 'auto' }}>
        <h2>Showroom</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><Link to="/" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Dashboard</Link></li>
          <li><Link to="/tractors" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Tractors</Link></li>
          <li><Link to="/sales" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Sales</Link></li>
          <li><Link to="/purchases" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Purchases</Link></li>
          <li><Link to="/spare-parts" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Spare Parts</Link></li>
          <li><Link to="/bills" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Bills</Link></li>
          <li><Link to="/todos" style={{ textDecoration: 'none', color: '#0066cc', display: 'block', marginBottom: 10 }}>Todos</Link></li>
        </ul>
        <button onClick={handleLogout} style={{ marginTop: 20, width: '100%', padding: 10, backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Logout</button>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, padding: 20 }}>
        <Routes>
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/tractors" element={<ProtectedRoute><Tractors /></ProtectedRoute>} />
          <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
          <Route path="/purchases" element={<ProtectedRoute><Purchases /></ProtectedRoute>} />
          <Route path="/spare-parts" element={<ProtectedRoute><SpareParts /></ProtectedRoute>} />
          <Route path="/bills" element={<ProtectedRoute><Bills /></ProtectedRoute>} />
          <Route path="/todos" element={<Todos />} />
        </Routes>
      </main>
    </div>
  )
}
