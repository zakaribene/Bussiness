const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    unique: true,
  },
  email: {
    type: String,
  },
  totalDebt: {
    type: Number,
    default: 0,
  },
  loyaltyPoints: {
    type: Number,
    default: 0,
  },
  address: {
    type: String,
  },
  debtHistory: [
    {
      sale: { type: mongoose.Schema.Types.ObjectId, ref: 'Sale' },
      amount: Number,
      date: { type: Date, default: Date.now },
      type: { type: String, enum: ['Incurred', 'Paid'] },
      paymentDetails: [
        {
          method: String,
          amount: Number,
        }
      ],
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Customer', customerSchema);
