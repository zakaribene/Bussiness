const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  storeName: {
    type: String,
    required: true,
    default: 'Bussenis Clothing'
  },
  currency: {
    type: String,
    required: true,
    default: 'USD'
  },
  taxRate: {
    type: Number,
    required: true,
    default: 0
  },
  contactNumber: String,
  email: String,
  address: String,
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Settings', settingsSchema);
