const express = require('express');
const router = express.Router();
const {
  getAccounts,
  createAccount,
  getAccountById,
} = require('../controllers/accountController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Account Routes
router.get('/', protect, authorize('Security', 'view'), getAccounts);
router.post('/', protect, authorize('Security', 'create'), createAccount);
router.get('/:id', protect, authorize('Security', 'view'), getAccountById);

module.exports = router;
