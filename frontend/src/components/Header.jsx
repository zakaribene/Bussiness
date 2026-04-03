import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Bell, Search, User } from 'lucide-react';

const Header = () => {
  const { logout, user } = useAuth();

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10 text-slate-300">
      <div className="flex items-center space-x-4 bg-slate-950/50 px-4 py-2 rounded-lg border border-slate-800 focus-within:border-indigo-500 transition-all w-96">
        <Search size={18} className="text-slate-500" />
        <input 
          type="text" 
          placeholder="Search for sales, inventory, or customers..." 
          className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-600"
        />
      </div>

      <div className="flex items-center space-x-6">
        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-slate-800 transition-all text-slate-400 hover:text-indigo-400">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
        </button>

        {/* User Menu */}
        <div className="flex items-center space-x-4 border-l border-slate-800 pl-6">
          <div className="text-right">
            <p className="text-sm font-semibold text-white">{user?.username || 'Guest'}</p>
            <p className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
              {user?.role?.name || 'Administrator'}
            </p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all border border-transparent hover:border-rose-500/20"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
