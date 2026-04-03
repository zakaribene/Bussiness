const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');

      req.user = await User.findById(decoded.id).select('-password').populate({
        path: 'role',
        populate: { path: 'permissions' }
      });

      if (!req.user) {
        return res.status(401).json({ message: 'Session expired: User no longer exists' });
      }

      next();
    } catch (error) {
      console.error('JWT Verification Error:', error.message);
      res.status(401).json({ message: `Authentication failed: ${error.message}` });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Authorization required: Missing Bearer token' });
  }
};

const authorize = (module, action) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: 'Access denied: No role assigned' });
    }

    // Role-based access control logic
    const hasPermission = req.user.role.permissions.some(p => 
      p.module === module && (p.action === action || p.action === 'all')
    );

    if (!hasPermission) {
      return res.status(403).json({ message: `Access denied for module: ${module}, action: ${action}` });
    }

    next();
  };
};

module.exports = { protect, authorize };
