const Purchase = require('../models/Purchase');
const Inventory = require('../models/Inventory');
const Product = require('../models/Product');

// @desc    Get all purchases
// @route   GET /api/purchase
// @access  Private/View
const getPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find({}).populate('items.product');
    res.json(purchases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new purchase and update inventory
// @route   POST /api/purchase
// @access  Private/Create
const createPurchase = async (req, res) => {
  const { items, supplier, purchaseDate, paymentMethod, referenceNo, status } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No items in purchase' });
  }

  // Calculate total cost
  const totalCost = items.reduce((acc, item) => acc + (item.costPrice * item.quantity), 0);

  const purchase = await Purchase.create({
    items,
    supplier,
    purchaseDate,
    totalCost,
    paymentMethod,
    referenceNo,
    status
  });

  if (purchase) {
    // Update Inventory for each item
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) continue;

      let inventory = await Inventory.findOne({ product: item.product });

      if (inventory) {
        // Update existing inventory
        inventory.availableQuantity += item.quantity;
        inventory.stockValue += (item.costPrice * item.quantity);
        inventory.lastAdjusted = Date.now();
        await inventory.save();
      } else {
        // Create new inventory record
        await Inventory.create({
          product: item.product,
          sku: product.sku,
          availableQuantity: item.quantity,
          stockValue: (item.costPrice * item.quantity),
        });
      }
    }

    res.status(201).json(purchase);
  } else {
    res.status(400).json({ message: 'Invalid purchase data' });
  }
};

// @desc    Get purchase by ID
// @route   GET /api/purchase/:id
// @access  Private/View
const getPurchaseById = async (req, res) => {
  const purchase = await Purchase.findById(req.params.id).populate('items.product');

  if (purchase) {
    res.json(purchase);
  } else {
    res.status(404).json({ message: 'Purchase record not found' });
  }
};

// @desc    Delete/Cancel purchase (Warning: Does not automatically reverse inventory in this version)
// @route   DELETE /api/purchase/:id
// @access  Private/Delete
const deletePurchase = async (req, res) => {
  const purchase = await Purchase.findById(req.params.id);

  if (purchase) {
    await Purchase.deleteOne({ _id: purchase._id });
    res.json({ message: 'Purchase record removed' });
  } else {
    res.status(404).json({ message: 'Purchase record not found' });
  }
};

module.exports = {
  getPurchases,
  createPurchase,
  getPurchaseById,
  deletePurchase
};
