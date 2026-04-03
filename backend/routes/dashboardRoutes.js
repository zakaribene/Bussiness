const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/authMiddleware');

// General Dashboard Routes
router.get('/', protect, authorize('Security', 'view'), getDashboardStats);

module.exports = router;
