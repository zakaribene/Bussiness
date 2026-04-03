const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
      costPrice: {
        type: Number,
        required: true,
      },
      expireDate: {
        type: Date,
      },
    }
  ],
  supplier: {
    type: String,
    required: true,
  },
  purchaseDate: {
    type: Date,
    default: Date.now,
  },
  totalCost: {
    type: Number,
    required: true,
    default: 0,
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Bank Transfer', 'Credit', 'EVC', 'eDahab'],
    required: true,
  },
  referenceNo: {
    type: String,
    unique: true,
    sparse: true,
  },
  status: {
    type: String,
    enum: ['Received', 'Pending', 'Ordered'],
    default: 'Received',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Purchase', purchaseSchema);
