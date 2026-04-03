const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controllers/settingsController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Get system settings
router.get('/', protect, authorize('Security', 'view'), getSettings);
// Update system settings
router.put('/', protect, authorize('Security', 'update'), updateSettings);

module.exports = router;
