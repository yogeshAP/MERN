const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

// Helper to get auth headers with token
function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
}

// Todos (no auth required)
export async function fetchTodos() {
  const res = await fetch(`${API_BASE}/api/todos`);
  return res.json();
}

export async function createTodo(title) {
  const res = await fetch(`${API_BASE}/api/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return res.json();
}

export async function updateTodo(id, data) {
  const res = await fetch(`${API_BASE}/api/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${API_BASE}/api/todos/${id}`, {
    method: 'DELETE',
  });
  return res.json();
}

// Tractors (auth required)
export async function fetchTractors() {
  const res = await fetch(`${API_BASE}/api/tractors`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

export async function createTractor(data) {
  const res = await fetch(`${API_BASE}/api/tractors`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateTractor(id, data) {
  const res = await fetch(`${API_BASE}/api/tractors/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTractor(id) {
  const res = await fetch(`${API_BASE}/api/tractors/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Sales (auth required)
export async function fetchSales() {
  const res = await fetch(`${API_BASE}/api/sales`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

export async function createSale(data) {
  const res = await fetch(`${API_BASE}/api/sales`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateSale(id, data) {
  const res = await fetch(`${API_BASE}/api/sales/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteSale(id) {
  const res = await fetch(`${API_BASE}/api/sales/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Purchases (auth required)
export async function fetchPurchases() {
  const res = await fetch(`${API_BASE}/api/purchases`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

export async function createPurchase(data) {
  const res = await fetch(`${API_BASE}/api/purchases`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updatePurchase(id, data) {
  const res = await fetch(`${API_BASE}/api/purchases/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deletePurchase(id) {
  const res = await fetch(`${API_BASE}/api/purchases/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Spare Parts (auth required)
export async function fetchSpareParts() {
  const res = await fetch(`${API_BASE}/api/spare-parts`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

export async function createSparePart(data) {
  const res = await fetch(`${API_BASE}/api/spare-parts`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateSparePart(id, data) {
  const res = await fetch(`${API_BASE}/api/spare-parts/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteSparePart(id) {
  const res = await fetch(`${API_BASE}/api/spare-parts/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}

// Bills (auth required)
export async function fetchBills() {
  const res = await fetch(`${API_BASE}/api/bills`, {
    headers: getAuthHeaders(),
  });
  return res.json();
}

export async function createBill(data) {
  const res = await fetch(`${API_BASE}/api/bills`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateBill(id, data) {
  const res = await fetch(`${API_BASE}/api/bills/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteBill(id) {
  const res = await fetch(`${API_BASE}/api/bills/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return res.json();
}
