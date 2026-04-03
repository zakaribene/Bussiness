const express = require('express');
const router = express.Router();
const {
  getExpenses,
  createExpense,
  deleteExpense
} = require('../controllers/expenseController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Expense Routes
router.get('/', protect, authorize('Expenses', 'view'), getExpenses);
router.post('/', protect, authorize('Expenses', 'create'), createExpense);
router.delete('/:id', protect, authorize('Expenses', 'delete'), deleteExpense);

module.exports = router;
