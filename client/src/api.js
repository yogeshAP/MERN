const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

// Todos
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

// Tractors
export async function fetchTractors() {
  const res = await fetch(`${API_BASE}/api/tractors`);
  return res.json();
}

export async function createTractor(data) {
  const res = await fetch(`${API_BASE}/api/tractors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateTractor(id, data) {
  const res = await fetch(`${API_BASE}/api/tractors/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTractor(id) {
  const res = await fetch(`${API_BASE}/api/tractors/${id}`, { method: 'DELETE' });
  return res.json();
}

// Sales
export async function fetchSales() {
  const res = await fetch(`${API_BASE}/api/sales`);
  return res.json();
}

export async function createSale(data) {
  const res = await fetch(`${API_BASE}/api/sales`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateSale(id, data) {
  const res = await fetch(`${API_BASE}/api/sales/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteSale(id) {
  const res = await fetch(`${API_BASE}/api/sales/${id}`, { method: 'DELETE' });
  return res.json();
}

// Purchases
export async function fetchPurchases() {
  const res = await fetch(`${API_BASE}/api/purchases`);
  return res.json();
}

export async function createPurchase(data) {
  const res = await fetch(`${API_BASE}/api/purchases`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updatePurchase(id, data) {
  const res = await fetch(`${API_BASE}/api/purchases/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deletePurchase(id) {
  const res = await fetch(`${API_BASE}/api/purchases/${id}`, { method: 'DELETE' });
  return res.json();
}

// Spare Parts
export async function fetchSpareParts() {
  const res = await fetch(`${API_BASE}/api/spare-parts`);
  return res.json();
}

export async function createSparePart(data) {
  const res = await fetch(`${API_BASE}/api/spare-parts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateSparePart(id, data) {
  const res = await fetch(`${API_BASE}/api/spare-parts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteSparePart(id) {
  const res = await fetch(`${API_BASE}/api/spare-parts/${id}`, { method: 'DELETE' });
  return res.json();
}

// Bills
export async function fetchBills() {
  const res = await fetch(`${API_BASE}/api/bills`);
  return res.json();
}

export async function createBill(data) {
  const res = await fetch(`${API_BASE}/api/bills`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateBill(id, data) {
  const res = await fetch(`${API_BASE}/api/bills/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteBill(id) {
  const res = await fetch(`${API_BASE}/api/bills/${id}`, { method: 'DELETE' });
  return res.json();
}
