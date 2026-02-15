const express = require('express');
const router = express.Router();
const SparePart = require('../models/SparePart');

// List
router.get('/', async (req, res) => {
  try {
    const spareParts = await SparePart.find().sort({ createdAt: -1 });
    res.json(spareParts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch spare parts' });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const sparePart = new SparePart(req.body);
    await sparePart.save();
    res.status(201).json(sparePart);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create spare part' });
  }
});

// Read
router.get('/:id', async (req, res) => {
  try {
    const sparePart = await SparePart.findById(req.params.id);
    if (!sparePart) return res.status(404).json({ error: 'Not found' });
    res.json(sparePart);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const sparePart = await SparePart.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sparePart) return res.status(404).json({ error: 'Not found' });
    res.json(sparePart);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const sparePart = await SparePart.findByIdAndDelete(req.params.id);
    if (!sparePart) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
