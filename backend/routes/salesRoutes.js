const express = require('express');
const router = express.Router();
const {
  getSales,
  createSale,
  getSaleById,
  updateSalePayment
} = require('../controllers/salesController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Sales Routes
router.get('/', protect, authorize('Sales', 'view'), getSales);
router.get('/:id', protect, authorize('Sales', 'view'), getSaleById);
router.post('/', protect, authorize('Sales', 'create'), createSale);
router.put('/:id/payment', protect, authorize('Sales', 'create'), updateSalePayment);

module.exports = router;
