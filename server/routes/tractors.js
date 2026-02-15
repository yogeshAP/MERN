const express = require('express');
const router = express.Router();
const Tractor = require('../models/Tractor');

// List
router.get('/', async (req, res) => {
  try {
    const tractors = await Tractor.find().sort({ createdAt: -1 });
    res.json(tractors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tractors' });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const tractor = new Tractor(req.body);
    await tractor.save();
    res.status(201).json(tractor);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create tractor' });
  }
});

// Read
router.get('/:id', async (req, res) => {
  try {
    const tractor = await Tractor.findById(req.params.id);
    if (!tractor) return res.status(404).json({ error: 'Not found' });
    res.json(tractor);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const tractor = await Tractor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!tractor) return res.status(404).json({ error: 'Not found' });
    res.json(tractor);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const tractor = await Tractor.findByIdAndDelete(req.params.id);
    if (!tractor) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
