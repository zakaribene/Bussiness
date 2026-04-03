const Expense = require('../models/Expense');
const Account = require('../models/Account');

// @desc    Get all expenses
// @route   GET /api/expenses
// @access  Private/View
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({}).populate('account').populate('recordedBy');
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new expense and update account balance
// @route   POST /api/expenses
// @access  Private/Create
const createExpense = async (req, res) => {
  const { description, amount, category, expenseDate, accountId } = req.body;

  if (!description || !amount || !accountId) {
    return res.status(400).json({ message: 'Missing mandatory expense data' });
  }

  try {
    const account = await Account.findById(accountId);
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    if (account.balance < amount) {
      return res.status(400).json({ message: 'Insufficient funds in the selected account' });
    }

    // 1. Create the Expense record
    const expense = await Expense.create({
      description,
      amount,
      category,
      expenseDate,
      account: accountId,
      recordedBy: req.user._id,
    });

    // 2. Update the Account balance and record transaction
    account.balance -= amount;
    account.transactions.push({
      amount,
      description: `Expense: ${description}`,
      type: 'Debit', // Drawing from asset
    });
    await account.save();

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an expense (Warning: Does not automatically reverse balance in this version)
// @route   DELETE /api/expenses/:id
// @access  Private/Delete
const deleteExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  if (expense) {
    await Expense.deleteOne({ _id: expense._id });
    res.json({ message: 'Expense record removed' });
  } else {
    res.status(404).json({ message: 'Expense record not found' });
  }
};

module.exports = {
  getExpenses,
  createExpense,
  deleteExpense,
};
