const express = require('express');
const router = express.Router();
const {
  getCustomers,
  createCustomer,
  updateCustomer,
  payCustomerDebt,
} = require('../controllers/customerController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Customer Routes
router.get('/', protect, authorize('Customers', 'view'), getCustomers);
router.post('/', protect, authorize('Customers', 'create'), createCustomer);
router.put('/:id/debt-payment', protect, authorize('Customers', 'update'), payCustomerDebt);
router.put('/:id', protect, authorize('Customers', 'update'), updateCustomer);

module.exports = router;
