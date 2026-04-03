const express = require('express');
const router = express.Router();
const {
  loginUser,
  registerUser,
  getUsers,
  updateUserStatus,
} = require('../controllers/authController');
const {
  getPermissions,
  createRole,
  updateRolePermissions,
  getRoles
} = require('../controllers/roleController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public
router.post('/login', loginUser);

// Private (Admin or Authorized)
router.post('/users', protect, authorize('Security', 'create'), registerUser);
router.get('/users', protect, authorize('Security', 'view'), getUsers);
router.put('/users/:id/status', protect, authorize('Security', 'update'), updateUserStatus);

router.post('/roles', protect, authorize('Security', 'create'), createRole);
router.get('/roles', protect, authorize('Security', 'view'), getRoles);
router.put('/roles/:id', protect, authorize('Security', 'update'), updateRolePermissions);

router.get('/permissions', protect, authorize('Security', 'view'), getPermissions);

module.exports = router;
