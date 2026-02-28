const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());

const PORT = process.env.PORT || 5000;

app.get('/api/ping', (req, res) => {
  res.json({ message: 'pong' });
});

function dbStateString(state) {
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  switch (state) {
    case 0:
      return 'disconnected';
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    default:
      return 'unknown';
  }
}

app.get('/api/health', (req, res) => {
  const state = mongoose.connection.readyState;
  res.json({
    api: 'ok',
    uptime_seconds: Math.floor(process.uptime()),
    db: dbStateString(state),
    dbState: state,
  });
});

// Auth middleware
const authMiddleware = require('./middleware/auth');

// Auth routes (no protection)
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Todo routes
const todoRoutes = require('./routes/todos');
app.use('/api/todos', todoRoutes);

// Showroom routes (protected)
const tractorRoutes = require('./routes/tractors');
const saleRoutes = require('./routes/sales');
const purchaseRoutes = require('./routes/purchases');
const sparePartRoutes = require('./routes/spareParts');
const billRoutes = require('./routes/bills');

app.use('/api/tractors', authMiddleware, tractorRoutes);
app.use('/api/sales', authMiddleware, saleRoutes);
app.use('/api/purchases', authMiddleware, purchaseRoutes);
app.use('/api/spare-parts', authMiddleware, sparePartRoutes);
app.use('/api/bills', authMiddleware, billRoutes);

async function start() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/mern_showroom';
  const skipDb = String(process.env.SKIP_DB || '').toLowerCase() === 'true';

  if (skipDb) {
    console.log('SKIP_DB=true, starting server without connecting to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

start();
