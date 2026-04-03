const express = require('express');
const router = express.Router();
const {
  getInventory,
  getInventoryByProductId,
  adjustInventory
} = require('../controllers/inventoryController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Inventory Routes
router.get('/', protect, authorize('Inventory', 'view'), getInventory);
router.get('/product/:id', protect, authorize('Inventory', 'view'), getInventoryByProductId);
router.put('/:id/adjust', protect, authorize('Inventory', 'update'), adjustInventory);

module.exports = router;
