const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getNextSku
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Product Routes
router.get('/', protect, authorize('Products', 'view'), getProducts);
router.get('/next-sku', protect, authorize('Products', 'view'), getNextSku);
router.get('/:id', protect, authorize('Products', 'view'), getProductById);
router.post('/', protect, authorize('Products', 'create'), createProduct);
router.put('/:id', protect, authorize('Products', 'update'), updateProduct);
router.delete('/:id', protect, authorize('Products', 'delete'), deleteProduct);

module.exports = router;
