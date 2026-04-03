const Customer = require('../models/Customer');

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

module.exports = {
  getCustomers,
  createCustomer,
  updateCustomer,
};
