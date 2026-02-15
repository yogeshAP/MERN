const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get('/api/ping', (req, res) => {
  res.json({ message: 'pong' });
});

async function start() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/mern_db';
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
