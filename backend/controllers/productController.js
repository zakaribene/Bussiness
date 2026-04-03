const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/products
// @access  Private/View
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Private/View
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Create
const createProduct = async (req, res) => {
  const { sku, name, image, price, loyaltyPoints, discount, expireOption, category } = req.body;

  const productExists = await Product.findOne({ sku });

  if (productExists) {
    return res.status(400).json({ message: 'Product with this SKU already exists' });
  }

  const product = await Product.create({
    sku,
    name,
    image,
    price,
    loyaltyPoints,
    discount,
    expireOption,
    category
  });

  if (product) {
    res.status(201).json(product);
  } else {
    res.status(400).json({ message: 'Invalid product data' });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Edit
const updateProduct = async (req, res) => {
  const { sku, name, image, price, loyaltyPoints, discount, expireOption, category } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.sku = sku || product.sku;
    product.name = name || product.name;
    product.image = image || product.image;
    product.price = price || product.price;
    product.loyaltyPoints = loyaltyPoints !== undefined ? loyaltyPoints : product.loyaltyPoints;
    product.discount = discount !== undefined ? discount : product.discount;
    product.expireOption = expireOption !== undefined ? expireOption : product.expireOption;
    product.category = category || product.category;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Delete
const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Get next available SKU
// @route   GET /api/products/next-sku
// @access  Private/View
const getNextSku = async (req, res) => {
  try {
    const products = await Product.find({}, { sku: 1 }).lean();
    
    // Filter for numeric SKUs and find the maximum
    const numericSkus = products
      .map(p => parseInt(p.sku))
      .filter(n => !isNaN(n));
    
    let nextNum = 1;
    if (numericSkus.length > 0) {
      nextNum = Math.max(...numericSkus) + 1;
    }
    
    // Pad to 2 digits (e.g., 01, 02...)
    const nextSku = nextNum.toString().padStart(2, '0');
    res.json({ nextSku });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getNextSku
};
