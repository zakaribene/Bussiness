const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    unique: true,
  },
  sku: {
    type: String,
    required: true,
  },
  availableQuantity: {
    type: Number,
    required: true,
    default: 0,
  },
  reserved: {
    type: Number,
    default: 0,
  },
  sold: {
    type: Number,
    default: 0,
  },
  stockValue: {
    type: Number,
    default: 0,
  },
  lowStockAlert: {
    type: Number,
    default: 10,
  },
  lastAdjusted: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Inventory', inventorySchema);
