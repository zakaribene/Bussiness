const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['Asset', 'Liability', 'Income', 'Expense'],
    required: true,
  },
  balance: {
    type: Number,
    default: 0,
  },
  openingBalance: {
    type: Number,
    default: 0,
  },
  transactions: [
    {
      date: { type: Date, default: Date.now },
      amount: Number,
      description: String,
      type: { type: String, enum: ['Debit', 'Credit'] }, // Debit (Decrease Asset), Credit (Increase Asset) - Wait, following standard accounting:
      // Asset: Debit (+), Credit (-)
      // Liability: Debit (-), Credit (+)
      // Income: Debit (-), Credit (+)
      // Expense: Debit (+), Credit (-)
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Account', accountSchema);
