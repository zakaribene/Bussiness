const PaymentMethod = require('../models/PaymentMethod');
const Account = require('../models/Account');

// @desc    Get all active payment methods
// @route   GET /api/payment-methods
// @access  Private/View
const getPaymentMethods = async (req, res) => {
  try {
    const paymentMethods = await PaymentMethod.find({ isActive: true });
    res.json(paymentMethods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new payment method
// @route   POST /api/payment-methods
// @access  Private/Create
const createPaymentMethod = async (req, res) => {
  const { name, type, details, isActive } = req.body;

  const paymentMethodExists = await PaymentMethod.findOne({ name });

  if (paymentMethodExists) {
    return res.status(400).json({ message: 'Payment method already exists' });
  }

  const paymentMethod = await PaymentMethod.create({
    name,
    type,
    details,
    isActive: isActive !== undefined ? isActive : true
  });

  if (paymentMethod) {
    if (type !== 'Debt') {
      await Account.findOneAndUpdate(
        { name },
        { $setOnInsert: { name, type: 'Asset', balance: 0, openingBalance: 0 } },
        { upsert: true, new: true }
      );
    }
    res.status(201).json(paymentMethod);
  } else {
    res.status(400).json({ message: 'Invalid payment method data' });
  }
};

module.exports = {
  getPaymentMethods,
  createPaymentMethod,
};
