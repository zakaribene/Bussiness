const Sale = require('../models/Sale');
const Purchase = require('../models/Purchase');
const Expense = require('../models/Expense');
const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const Account = require('../models/Account');
const PaymentMethod = require('../models/PaymentMethod');

// @desc    Get dashboard KPIs and Chart Data
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    // 1. Total Revenue
    const sales = await Sale.find({});
    const totalRevenue = sales.reduce((acc, s) => acc + (s.totalAmount || 0), 0);

    // 2. Total Expenses
    const expenses = await Expense.find({});
    const totalExpenses = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);

    // 3. Purchase Costs
    const purchases = await Purchase.find({});
    const totalPurchaseCost = purchases.reduce((acc, p) => acc + (p.totalCost || 0), 0);

    // 4. Net Profit (Estimated)
    const netProfit = totalRevenue - totalExpenses - totalPurchaseCost;

    // 4b. Payment method balances
    const paymentMethods = await PaymentMethod.find({ isActive: true });

    await Promise.all(
      paymentMethods
        .filter(method => method.type !== 'Debt')
        .map(method => Account.findOneAndUpdate(
          { name: method.name },
          { $setOnInsert: { name: method.name, type: 'Asset', balance: 0, openingBalance: 0 } },
          { upsert: true, new: true }
        ))
    );

    const accounts = await Account.find({});

    const paymentBalances = paymentMethods.map((method) => {
      const accountName = method.type === 'Debt' ? 'Debt Account' : method.name;
      const account = accounts.find(acc => acc.name === accountName);

      return {
        _id: method._id,
        name: method.name,
        type: method.type,
        details: method.details,
        accountName,
        balance: account?.balance || 0,
      };
    });

    const totalPaymentBalance = paymentBalances
      .filter(method => method.type !== 'Debt')
      .reduce((acc, method) => acc + method.balance, 0);

    const totalReceivables = paymentBalances
      .filter(method => method.type === 'Debt')
      .reduce((acc, method) => acc + method.balance, 0);

    // 5. Inventory Metrics
    const inventoryItems = await Inventory.find({});
    const lowStockCount = inventoryItems.filter(i => i.availableQuantity <= 5).length;
    const totalProducts = await Product.countDocuments();

    // 6. Recent Sales (Last 5)
    const recentSales = await Sale.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('customer', 'name');

    // 7. Sales by Category (Mocked or derived)
    // For now, let's just return the top 5 products sold
    const topProducts = inventoryItems
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5);

    const topProductsPopulated = await Promise.all(
      topProducts.map(async (item) => {
        const prod = await Product.findById(item.product);
        return { name: prod ? prod.name : 'Unknown', sold: item.sold };
      })
    );

    res.json({
      kpis: {
        totalRevenue,
        totalExpenses,
        netProfit,
        totalPaymentBalance,
        totalReceivables,
        lowStockCount,
        totalProducts,
        totalSalesCount: sales.length
      },
      paymentBalances,
      recentSales,
      topProducts: topProductsPopulated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
};
