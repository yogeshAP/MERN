const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  tractorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tractor', required: true },
  quantity: { type: Number, required: true },
  pricePerUnit: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'partial', 'completed'], default: 'pending' },
  saleDate: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Sale', SaleSchema);
