const Sale = require('../models/Sale');
const Purchase = require('../models/Purchase');
const Expense = require('../models/Expense');
const Inventory = require('../models/Inventory');

// @desc    Get financial summary report
// @route   GET /api/reports/summary
// @access  Private/Admin
const getSummaryReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = {};
    if (startDate && endDate) {
      filter.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const [sales, purchases, expenses, inventory] = await Promise.all([
      Sale.find(filter),
      Purchase.find(filter),
      Expense.find(filter),
      Inventory.find({})
    ]);

    const totalRevenue = sales.reduce((acc, s) => acc + s.totalAmount, 0);
    const totalPurchase = purchases.reduce((acc, p) => acc + p.totalAmount, 0);
    const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);
    const totalStockValue = inventory.reduce((acc, i) => acc + i.stockValue, 0);

    const netProfit = totalRevenue - totalPurchase - totalExpense;

    res.json({
      revenue: totalRevenue,
      purchase: totalPurchase,
      expense: totalExpense,
      stockValue: totalStockValue,
      netProfit,
      salesCount: sales.length,
      purchaseCount: purchases.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSummaryReport
};
