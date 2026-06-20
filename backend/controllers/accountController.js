const Account = require('../models/Account');
const PaymentMethod = require('../models/PaymentMethod');

const syncPaymentMethodAccounts = async () => {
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

  return paymentMethods;
};

// @desc    Get all accounts (Ledger)
// @route   GET /api/accounts
// @access  Private/View
const getAccounts = async (req, res) => {
  try {
    const paymentMethods = await syncPaymentMethodAccounts();
    const accounts = await Account.find({});

    const enrichedAccounts = accounts.map((account) => {
      const accountObject = account.toObject();
      const paymentMethod = paymentMethods.find(method => (
        method.type === 'Debt'
          ? account.name === 'Debt Account'
          : account.name === method.name
      ));

      return {
        ...accountObject,
        isPaymentMethod: Boolean(paymentMethod),
        paymentMethodType: paymentMethod?.type || null,
        paymentMethodName: paymentMethod?.name || null,
      };
    });

    res.json(enrichedAccounts);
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
