const express = require('express');
const router = express.Router();
const { getSummaryReport } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get financial summary report
router.get('/summary', protect, authorize('Reports', 'view'), getSummaryReport);

module.exports = router;
