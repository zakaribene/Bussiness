const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String, // URL/Path to image
    default: '',
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  loyaltyPoints: {
    type: Number,
    default: 0,
  },
  discount: {
    type: Number,
    default: 0,
  },
  expireOption: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    default: 'General',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

productSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
