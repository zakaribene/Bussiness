const Inventory = require('../models/Inventory');

// @desc    Get all inventory
// @route   GET /api/inventory
// @access  Private/View
const getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.find({}).populate('product');
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get inventory by Product ID
// @route   GET /api/inventory/product/:id
// @access  Private/View
const getInventoryByProductId = async (req, res) => {
  const inventory = await Inventory.findOne({ product: req.params.id }).populate('product');

  if (inventory) {
    res.json(inventory);
  } else {
    res.status(404).json({ message: 'Inventory record not found for this product' });
  }
};

// @desc    Adjust inventory (Manual Adjustment)
// @route   PUT /api/inventory/:id/adjust
// @access  Private/Update
const adjustInventory = async (req, res) => {
  const { availableQuantity, reserved, sold, stockValue } = req.body;

  const inventory = await Inventory.findById(req.params.id);

  if (inventory) {
    inventory.availableQuantity = availableQuantity !== undefined ? availableQuantity : inventory.availableQuantity;
    inventory.reserved = reserved !== undefined ? reserved : inventory.reserved;
    inventory.sold = sold !== undefined ? sold : inventory.sold;
    inventory.stockValue = stockValue !== undefined ? stockValue : inventory.stockValue;
    inventory.lastAdjusted = Date.now();

    const updatedInventory = await inventory.save();
    res.json(updatedInventory);
  } else {
    res.status(404).json({ message: 'Inventory record not found' });
  }
};

module.exports = {
  getInventory,
  getInventoryByProductId,
  adjustInventory
};
