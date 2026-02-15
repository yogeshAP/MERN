const mongoose = require('mongoose');

const TractorSchema = new mongoose.Schema({
  model: { type: String, required: true },
  manufacturer: { type: String, required: true },
  price: { type: Number, required: true },
  hsCode: { type: String }, // HS Code for import/export
  specifications: { type: String },
  quantity: { type: Number, default: 0 }, // in stock
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Tractor', TractorSchema);
