const mongoose = require('mongoose');

const PurchaseSchema = new mongoose.Schema({
  tractorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tractor', required: true },
  quantity: { type: Number, required: true },
  costPerUnit: { type: Number, required: true },
  totalCost: { type: Number, required: true },
  supplierName: { type: String, required: true },
  supplierPhone: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'partial', 'completed'], default: 'pending' },
  purchaseDate: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Purchase', PurchaseSchema);
