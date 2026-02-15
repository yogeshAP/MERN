const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Tractor = require('../models/Tractor');

// List
router.get('/', async (req, res) => {
  try {
    const sales = await Sale.find().populate('tractorId').sort({ createdAt: -1 });
    res.json(sales);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const sale = new Sale(req.body);
    await sale.save();
    // Update tractor quantity
    await Tractor.findByIdAndUpdate(req.body.tractorId, { $inc: { quantity: -req.body.quantity } });
    res.status(201).json(sale);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create sale' });
  }
});

// Read
router.get('/:id', async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate('tractorId');
    if (!sale) return res.status(404).json({ error: 'Not found' });
    res.json(sale);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sale) return res.status(404).json({ error: 'Not found' });
    res.json(sale);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const sale = await Sale.findByIdAndDelete(req.params.id);
    if (!sale) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
