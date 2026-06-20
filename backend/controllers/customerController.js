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

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private/View
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({});
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new customer
// @route   POST /api/customers
// @access  Private/Create
const createCustomer = async (req, res) => {
  const { name, phone, email, address } = req.body;

  const customerExists = await Customer.findOne({ phone });

  if (customerExists && phone) {
    return res.status(400).json({ message: 'Customer with this phone already exists' });
  }

  const customer = await Customer.create({
    name,
    phone,
    email,
    address
  });

  if (customer) {
    res.status(201).json(customer);
  } else {
    res.status(400).json({ message: 'Invalid customer data' });
  }
};

// @desc    Update customer details
// @route   PUT /api/customers/:id
// @access  Private/Update
const updateCustomer = async (req, res) => {
  const customer = await Customer.findById(req.params.id);

  if (customer) {
    customer.name = req.body.name || customer.name;
    customer.phone = req.body.phone || customer.phone;
    customer.email = req.body.email || customer.email;
    customer.address = req.body.address || customer.address;

    const updatedCustomer = await customer.save();
    res.json(updatedCustomer);
  } else {
    res.status(404).json({ message: 'Customer not found' });
  }
};

// @desc    Pay customer debt with one or more payment methods
// @route   PUT /api/customers/:id/debt-payment
// @access  Private/Update
const payCustomerDebt = async (req, res) => {
  const { paymentDetails } = req.body;
  const payments = (paymentDetails || [])
    .map(payment => ({
      method: payment.method,
      amount: Number(payment.amount) || 0,
    }))
    .filter(payment => payment.method && payment.amount > 0);

  if (payments.length === 0) {
    return res.status(400).json({ message: 'Please enter at least one payment amount' });
  }

  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);

    if (customer.totalDebt <= 0) {
      return res.status(400).json({ message: 'Customer has no active debt' });
    }

    if (totalPaid > customer.totalDebt) {
      return res.status(400).json({ message: 'Payment cannot be greater than customer debt' });
    }

    customer.totalDebt = Math.max(0, customer.totalDebt - totalPaid);
    customer.debtHistory.push({
      amount: totalPaid,
      type: 'Paid',
      paymentDetails: payments,
    });

    for (const payment of payments) {
      const account = await getPaymentAccount(payment.method);
      if (account) {
        account.balance += payment.amount;
        account.transactions.push({
          amount: payment.amount,
          description: `Customer debt payment from ${customer.name}`,
          type: 'Credit',
        });
        await account.save();
      }
    }

    const debtAccount = await Account.findOne({ name: 'Debt Account' });
    if (debtAccount) {
      debtAccount.balance = Math.max(0, debtAccount.balance - totalPaid);
      debtAccount.transactions.push({
        amount: totalPaid,
        description: `Customer debt settled by ${customer.name}`,
        type: 'Debit',
      });
      await debtAccount.save();
    }

    const updatedCustomer = await customer.save();
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCustomers,
  createCustomer,
  updateCustomer,
  payCustomerDebt,
};
