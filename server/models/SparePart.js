const mongoose = require('mongoose');

const SparePartSchema = new mongoose.Schema({
  name: { type: String, required: true },
  part_code: { type: String, unique: true },
  description: { type: String },
  category: { type: String }, // e.g., "Engine", "Transmission", "Tires"
  price: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  supplier: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('SparePart', SparePartSchema);
