const mongoose = require('mongoose');

const BillSchema = new mongoose.Schema({
  billNumber: { type: String, unique: true, required: true },
  billType: { type: String, enum: ['sale', 'purchase', 'spare_parts'], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId }, // reference to Sale, Purchase, or SparePart
  itemName: { type: String },
  quantity: { type: Number },
  unitPrice: { type: Number },
  totalAmount: { type: Number, required: true },
  taxAmount: { type: Number, default: 0 },
  grandTotal: { type: Number, required: true },
  partyName: { type: String }, // customer or supplier
  partyPhone: { type: String },
  billDate: { type: Date, default: Date.now },
  paymentStatus: { type: String, enum: ['pending', 'partial', 'completed'], default: 'pending' },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Bill', BillSchema);
