const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');
const Tractor = require('../models/Tractor');

// List
router.get('/', async (req, res) => {
  try {
    const purchases = await Purchase.find().populate('tractorId').sort({ createdAt: -1 });
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch purchases' });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const purchase = new Purchase(req.body);
    await purchase.save();
    // Update tractor quantity
    await Tractor.findByIdAndUpdate(req.body.tractorId, { $inc: { quantity: req.body.quantity } });
    res.status(201).json(purchase);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create purchase' });
  }
});

// Read
router.get('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id).populate('tractorId');
    if (!purchase) return res.status(404).json({ error: 'Not found' });
    res.json(purchase);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!purchase) return res.status(404).json({ error: 'Not found' });
    res.json(purchase);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndDelete(req.params.id);
    if (!purchase) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
