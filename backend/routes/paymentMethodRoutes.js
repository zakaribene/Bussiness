const express = require('express');
const router = express.Router();
const {
  getPaymentMethods,
  createPaymentMethod,
} = require('../controllers/paymentMethodController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Payment Method Routes
router.get('/', protect, authorize('Sales', 'view'), getPaymentMethods);
router.post('/', protect, authorize('Security', 'create'), createPaymentMethod);

module.exports = router;
