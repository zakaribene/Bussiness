const mongoose = require('mongoose');

const paymentMethodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['Cash', 'Bank Transfer', 'Mobile Money', 'Debt'],
    required: true,
  },
  details: {
    type: String, // e.g. "EVC Plus Number", "Bank Account Number"
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('PaymentMethod', paymentMethodSchema);
