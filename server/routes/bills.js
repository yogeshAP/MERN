const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');

// Generate bill number
function generateBillNumber() {
  return 'BILL-' + Date.now();
}

// List
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bills' });
  }
});

// Create
router.post('/', async (req, res) => {
  try {
    const bill = new Bill({
      ...req.body,
      billNumber: generateBillNumber(),
    });
    await bill.save();
    res.status(201).json(bill);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create bill' });
  }
});

// Read
router.get('/:id', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ error: 'Not found' });
    res.json(bill);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!bill) return res.status(404).json({ error: 'Not found' });
    res.json(bill);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
