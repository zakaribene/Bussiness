import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './modules/security/Login';
import DashboardLayout from './layouts/DashboardLayout';

// Module Imports (Security)
import UserList from './modules/security/UserList';
import UserCreate from './modules/security/UserCreate';
import RoleList from './modules/security/RoleList';
import RoleCreate from './modules/security/RoleCreate';
import Settings from './modules/settings/Settings';

// Module Imports (Products)
import ProductList from './modules/products/ProductList';
import ProductCreate from './modules/products/ProductCreate';
import ProductView from './modules/products/ProductView';
import ProductUpdate from './modules/products/ProductUpdate';

// Module Imports (Purchase)
import PurchaseList from './modules/purchase/PurchaseList';
import PurchaseCreate from './modules/purchase/PurchaseCreate';
import PurchaseView from './modules/purchase/PurchaseView';

// Module Imports (Inventory)
import InventoryList from './modules/inventory/InventoryList';
import InventoryAdjust from './modules/inventory/InventoryAdjust';
import InventoryView from './modules/inventory/InventoryView';

// Module Imports (Sales)
import SalesList from './modules/sales/SalesList';
import SalesView from './modules/sales/SalesView';
import POS from './modules/sales/POS';
import SalesReceipt from './modules/sales/SalesReceipt';

// Module Imports (Customers)
import CustomerList from './modules/customers/CustomerList';
import CustomerCreate from './modules/customers/CustomerCreate';
import CustomerUpdate from './modules/customers/CustomerUpdate';

// Module Imports (Accounting)
import AccountList from './modules/accounts/AccountList';
import AccountCreate from './modules/accounts/AccountCreate';
import AccountView from './modules/accounts/AccountView';

// Module Imports (Payment Methods)
import PaymentMethodList from './modules/payment-methods/PaymentMethodList';
import PaymentMethodCreate from './modules/payment-methods/PaymentMethodCreate';

// Module Imports (Expenses)
import ExpenseList from './modules/expenses/ExpenseList';
import ExpenseCreate from './modules/expenses/ExpenseCreate';

// Module Imports (Dashboard)
import Dashboard from './modules/dashboard/Dashboard';
import ReportView from './modules/reports/ReportView';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Dashboard Routes */}
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* Security Module */}
            <Route path="security/users" element={<UserList />} />
            <Route path="security/users/create" element={<UserCreate />} />
            <Route path="security/roles" element={<RoleList />} />
            <Route path="security/roles/create" element={<RoleCreate />} />

            {/* Products Module */}
            <Route path="products" element={<ProductList />} />
            <Route path="products/create" element={<ProductCreate />} />
            <Route path="products/view/:id" element={<ProductView />} />
            <Route path="products/update/:id" element={<ProductUpdate />} />

            {/* Purchase Module */}
            <Route path="purchase" element={<PurchaseList />} />
            <Route path="purchase/create" element={<PurchaseCreate />} />
            <Route path="purchase/view/:id" element={<PurchaseView />} />

            {/* Inventory Module */}
            <Route path="inventory" element={<InventoryList />} />
            <Route path="inventory/adjust/:id" element={<InventoryAdjust />} />
            <Route path="inventory/view/:id" element={<InventoryView />} />

            {/* Sales Module */}
            <Route path="sales" element={<SalesList />} />
            <Route path="sales/pos" element={<POS />} />
            <Route path="sales/view/:id" element={<SalesView />} />
            <Route path="sales/receipt/:id" element={<SalesReceipt />} />

            {/* Customers Module */}
            <Route path="customers" element={<CustomerList />} />
            <Route path="customers/create" element={<CustomerCreate />} />
            <Route path="customers/update/:id" element={<CustomerUpdate />} />

            {/* Accounting Module */}
            <Route path="accounts" element={<AccountList />} />
            <Route path="accounts/create" element={<AccountCreate />} />
            <Route path="accounts/view/:id" element={<AccountView />} />

            {/* Payment Methods Module */}
            <Route path="payment-methods" element={<PaymentMethodList />} />
            <Route path="payment-methods/create" element={<PaymentMethodCreate />} />

            {/* Expense Module */}
            <Route path="expenses" element={<ExpenseList />} />
            <Route path="expenses/create" element={<ExpenseCreate />} />
            
            {/* Reports Module */}
            <Route path="reports" element={<ReportView />} />
            
            {/* Settings Module */}
            <Route path="settings" element={<Settings />} />

            {/* Other modules will be added here */}
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
