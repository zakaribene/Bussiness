const express = require('express');
const router = express.Router();
const {
  getPurchases,
  createPurchase,
  getPurchaseById,
  deletePurchase
} = require('../controllers/purchaseController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Purchase Routes
router.get('/', protect, authorize('Purchase', 'view'), getPurchases);
router.get('/:id', protect, authorize('Purchase', 'view'), getPurchaseById);
router.post('/', protect, authorize('Purchase', 'create'), createPurchase);
router.delete('/:id', protect, authorize('Purchase', 'delete'), deletePurchase);

module.exports = router;
