const Role = require('../models/Role');
const Permission = require('../models/Permission');

// @desc    Get all permissions
// @route   GET /api/auth/permissions
// @access  Private/Admin
const getPermissions = async (req, res) => {
  const permissions = await Permission.find({});
  res.json(permissions);
};

// @desc    Create a new role
// @route   POST /api/auth/roles
// @access  Private/Admin
const createRole = async (req, res) => {
  const { name, permissions } = req.body;

  if (!name || !permissions || permissions.length === 0) {
    return res.status(400).json({ message: 'Role name and at least one permission are required' });
  }

  const role = await Role.create({
    name,
    permissions,
  });

  if (role) {
    res.status(201).json(role);
  } else {
    res.status(400).json({ message: 'Invalid role data' });
  }
};

// @desc    Update a role's permissions
// @route   PUT /api/auth/roles/:id
// @access  Private/Admin
const updateRolePermissions = async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (role) {
    role.permissions = req.body.permissions || role.permissions;
    const updatedRole = await role.save();
    res.json(updatedRole);
  } else {
    res.status(404).json({ message: 'Role not found' });
  }
};

// @desc    Get all roles
// @route   GET /api/auth/roles
// @access  Private/Admin
const getRoles = async (req, res) => {
  const roles = await Role.find({}).populate('permissions');
  res.json(roles);
};

module.exports = {
  getPermissions,
  createRole,
  updateRolePermissions,
  getRoles,
};
