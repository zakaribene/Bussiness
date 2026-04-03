const Account = require('../models/Account');

// @desc    Get all accounts (Ledger)
// @route   GET /api/accounts
// @access  Private/View
const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({});
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new account
// @route   POST /api/accounts
// @access  Private/Create
const createAccount = async (req, res) => {
  const { name, type, openingBalance } = req.body;

  const accountExists = await Account.findOne({ name });

  if (accountExists) {
    return res.status(400).json({ message: 'Account already exists' });
  }

  const account = await Account.create({
    name,
    type,
    openingBalance,
    balance: openingBalance || 0
  });

  if (account) {
    res.status(201).json(account);
  } else {
    res.status(400).json({ message: 'Invalid account data' });
  }
};

// @desc    Get single account transactions
// @route   GET /api/accounts/:id
// @access  Private/View
const getAccountById = async (req, res) => {
  const account = await Account.findById(req.params.id);

  if (account) {
    res.json(account);
  } else {
    res.status(404).json({ message: 'Account not found' });
  }
};

module.exports = {
  getAccounts,
  createAccount,
  getAccountById,
};
