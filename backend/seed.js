const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Role = require('./models/Role');
const Permission = require('./models/Permission');
const Account = require('./models/Account');
const PaymentMethod = require('./models/PaymentMethod');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // 1. Clear existing data
    await User.deleteMany();
    await Role.deleteMany();
    await Permission.deleteMany();
    await Account.deleteMany();
    await PaymentMethod.deleteMany();

    // 2. Create Permissions for all modules
    const modules = [
      'Security', 'Products', 'Purchase', 'Inventory', 'Sales', 
      'Payments', 'Customers', 'Receipts', 'PaymentMethods', 
      'Accounting', 'Reports', 'Dashboard'
    ];
    const actions = ['view', 'create', 'update', 'delete'];
    
    let permissionDocs = [];
    for (const mod of modules) {
      for (const act of actions) {
        permissionDocs.push({ name: `${mod}_${act}`, module: mod, action: act });
      }
    }
    const createdPermissions = await Permission.insertMany(permissionDocs);

    // 3. Create Admin Role
    const adminRole = await Role.create({
      name: 'Admin',
      permissions: createdPermissions.map(p => p._id),
    });

    // 4. Create Admin User (Using PLAIN password - model hashes it)
    await User.create({
      username: 'admin',
      email: 'admin@gmail.com',
      password: 'admin123',
      role: adminRole._id,
    });

    // 5. Create Default Accounts
    await Account.insertMany([
      { name: 'Cash', type: 'Asset', balance: 0 },
      { name: 'Bank Account', type: 'Asset', balance: 0 },
      { name: 'Debt Account', type: 'Asset', balance: 0 },
      { name: 'Sales Income', type: 'Income', balance: 0 },
      { name: 'Operating Expenses', type: 'Expense', balance: 0 },
    ]);

    // 6. Create Default Payment Methods
    await PaymentMethod.insertMany([
      { name: 'Cash', type: 'Cash' },
      { name: 'Bank Transfer', type: 'Bank Transfer' },
      { name: 'EVC Plus', type: 'Mobile Money' },
      { name: 'Credit/Debt', type: 'Debt' },
    ]);

    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
