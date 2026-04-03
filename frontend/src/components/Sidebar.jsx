import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, ShoppingBag, ShoppingCart, Package, BarChart3, 
  CreditCard, UserCheck, Printer, Settings, LayoutDashboard,
  Wallet, FileText, Shield, Truck, BookOpen, TrendingDown
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const path = location.pathname;

  const menuItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { title: 'Users Management', icon: <Users size={20} />, path: '/security/users' },
    { title: 'Roles & Access', icon: <Shield size={20} />, path: '/security/roles' },
    { title: 'Products', icon: <ShoppingBag size={20} />, path: '/products' },
    { title: 'Purchase', icon: <ShoppingCart size={20} />, path: '/purchase' },
    { title: 'Inventory', icon: <Package size={20} />, path: '/inventory' },
    { title: 'Sales (POS)', icon: <ShoppingCart size={20} />, path: '/sales/pos' },
    { title: 'Sales History', icon: <BookOpen size={20} />, path: '/sales' },
    { title: 'Customers', icon: <UserCheck size={20} />, path: '/customers' },
    { title: 'Accounting', icon: <Wallet size={20} />, path: '/accounts' },
    { title: 'Payment Methods', icon: <CreditCard size={20} />, path: '/payment-methods' },
    { title: 'Expenses', icon: <TrendingDown size={20} />, path: '/expenses' },
    { title: 'Reports', icon: <FileText size={20} />, path: '/reports' },
    { title: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 text-slate-300">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Bussenis
        </h1>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              path.startsWith(item.path) 
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/10' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="text-sm font-medium">{item.title}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-950/50">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
            A
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate text-white">Admin User</p>
            <p className="text-xs text-slate-500 truncate">admin@bussenis.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
