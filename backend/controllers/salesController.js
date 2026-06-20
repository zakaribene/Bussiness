const Sale = require('../models/Sale');
const Inventory = require('../models/Inventory');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Account = require('../models/Account');

const getPaymentAccount = async (methodName) => {
  if (!methodName || methodName === 'Credit/Debt') {
    return Account.findOne({ name: 'Cash' });
  }

  return Account.findOneAndUpdate(
    { name: methodName },
    { $setOnInsert: { name: methodName, type: 'Asset', balance: 0, openingBalance: 0 } },
    { upsert: true, new: true }
  );
};

// Helper: Generate Invoice Number
const generateInvoiceNo = () => {
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const randomStr = Math.floor(1000 + Math.random() * 9000);
  return `INV-${dateStr}-${randomStr}`;
};

// @desc    Get all sales
// @route   GET /api/sales
// @access  Private/View
const getSales = async (req, res) => {
  try {
    const sales = await Sale.find({}).populate('items.product').populate('customer').populate('seller');
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new sale (POS Transaction)
// @route   POST /api/sales
// @access  Private/Create
const createSale = async (req, res) => {
  const { items, customerId, paymentDetails, paidAmount, changeAmount, paymentStatus } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No items in sale' });
  }

  try {
    // 1. Calculate totals and Loyalty Points
    let totalAmount = 0;
    let earnedLoyaltyPoints = 0;
    
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) throw new Error(`Product not found: ${item.product}`);
      
      // Stock Validation
      const inventory = await Inventory.findOne({ product: item.product });
      if (!inventory || inventory.availableQuantity < item.quantity) {
        throw new Error(`Insufficient stock for product: ${product.name}`);
      }

      totalAmount += item.subtotal;
      earnedLoyaltyPoints += (product.loyaltyPoints * item.quantity);
    }

    // 2. Create the Sale record
    const sale = await Sale.create({
      items,
      customer: customerId || null,
      totalAmount,
      paidAmount,
      changeAmount,
      paymentStatus,
      paymentDetails,
      invoiceNumber: generateInvoiceNo(),
      seller: req.user._id,
    });

    // 3. Update Inventory for each item
    for (const item of items) {
      const inventory = await Inventory.findOne({ product: item.product });
      inventory.availableQuantity -= item.quantity;
      inventory.sold += item.quantity;
      inventory.lastAdjusted = Date.now();
      await inventory.save();
    }

    // 4. Update Customer (Debt & Loyalty)
    if (customerId) {
      const customer = await Customer.findById(customerId);
      if (customer) {
        if (paymentStatus === 'Debt' || paymentStatus === 'Partial') {
          const debtAmount = totalAmount - paidAmount;
          customer.totalDebt += debtAmount;
          customer.debtHistory.push({
            sale: sale._id,
            amount: debtAmount,
            type: 'Incurred'
          });
        }
        customer.loyaltyPoints += earnedLoyaltyPoints;
        await customer.save();
      }
    }

    // 5. Update Accounting (Cash/Payment Method Account)
    for (const payment of paymentDetails) {
      const account = await getPaymentAccount(payment.method);
      if (account) {
        account.balance += payment.amount;
        account.transactions.push({
          amount: payment.amount,
          description: `Sale ${sale.invoiceNumber}`,
          type: 'Credit' // Increase asset
        });
        await account.save();
      }
    }

    // If it's debt, update the Debt Account (Asset)
    if (paymentStatus === 'Debt' || paymentStatus === 'Partial') {
      const debtAmount = totalAmount - paidAmount;
      const debtAccount = await Account.findOne({ name: 'Debt Account' });
      if (debtAccount) {
        debtAccount.balance += debtAmount;
        debtAccount.transactions.push({
          amount: debtAmount,
          description: `Customer Debt from Sale ${sale.invoiceNumber}`,
          type: 'Credit'
        });
        await debtAccount.save();
      }
    }

    res.status(201).json(sale);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get sale by ID
// @route   GET /api/sales/:id
// @access  Private/View
const getSaleById = async (req, res) => {
  const sale = await Sale.findById(req.params.id)
    .populate('items.product')
    .populate('customer')
    .populate('seller');

  if (sale) {
    res.json(sale);
  } else {
    res.status(404).json({ message: 'Sale record not found' });
  }
};

// @desc    Update sale payment details
// @route   PUT /api/sales/:id/payment
// @access  Private/Update
const updateSalePayment = async (req, res) => {
  const { paymentDetails, paidAmount, changeAmount, paymentStatus } = req.body;

  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: 'Sale record not found' });
    }

    // Update payment info
    sale.paymentDetails = paymentDetails;
    sale.paidAmount = paidAmount;
    sale.changeAmount = changeAmount;
    sale.paymentStatus = paymentStatus;

    // Update account balances for new payments
    for (const payment of paymentDetails) {
      const account = await getPaymentAccount(payment.method);
      if (account) {
        // Note: In a production system, we'd reverse old payments first
        // For now, just ensure the payment is tracked
      }
    }

    // Update customer debt if applicable
    if (sale.customer) {
      const customer = await Customer.findById(sale.customer);
      if (customer) {
        if (paymentStatus === 'Paid' && sale.paymentStatus !== 'Paid') {
          // Debt is now fully paid
          const debtAmount = sale.totalAmount - sale.paidAmount;
          customer.totalDebt = Math.max(0, customer.totalDebt - debtAmount);
          customer.debtHistory.push({
            sale: sale._id,
            amount: debtAmount,
            type: 'Paid'
          });
          await customer.save();
        }
      }
    }

    const updatedSale = await sale.save();
    const populated = await Sale.findById(updatedSale._id)
      .populate('items.product')
      .populate('customer')
      .populate('seller');
    
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSales,
  createSale,
  getSaleById,
  updateSalePayment,
};
