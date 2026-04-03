import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, Receipt, Wallet, 
  TrendingDown, Calendar, User, 
  Trash2, Filter, AlertCircle, 
  ArrowDownLeft, PieChart, Landmark
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/expenses', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12 selection:bg-rose-500/10">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Expense Tracking</h1>
          <p className="text-slate-500 text-sm font-medium">Monitoring operational leakage, utility overheads, and miscellaneous corporate spending.</p>
        </div>
        <Link 
          to="/expenses/create"
          className="bg-rose-600 hover:bg-rose-500 text-white font-black py-4 px-8 rounded-2xl shadow-2xl shadow-rose-500/20 transition-all active:scale-95 flex items-center space-x-3 uppercase tracking-widest text-xs"
        >
          <Plus size={18} />
          <span>Record Expense</span>
        </Link>
      </div>

      {/* Expense Analytics Hub */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group">
           <div className="absolute right-0 top-0 p-6 text-rose-500/5 group-hover:scale-125 transition-transform duration-1000">
             <TrendingDown size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Gross Operational Cost</p>
          <p className="text-4xl font-black text-white leading-none">${totalExpenses.toLocaleString()}</p>
          <div className="mt-6 flex items-center text-[10px] text-rose-500 font-black uppercase tracking-wider">
            <ArrowDownLeft size={16} className="mr-2" /> Capital Outflow
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group">
           <div className="absolute right-0 top-0 p-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-1000">
             <PieChart size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Expense Log Depth</p>
          <p className="text-4xl font-black text-white leading-none">{expenses.length}</p>
          <div className="mt-6 flex items-center text-[10px] text-indigo-400 font-black uppercase tracking-wider">
             <Receipt size={16} className="mr-2" /> Active Records
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[40px] flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-3">
               <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Audit Transparency</p>
            </div>
            <p className="text-[11px] text-slate-600 font-medium leading-relaxed uppercase tracking-tighter">Every expense recorded is automatically deducted from the designated ledger account.</p>
        </div>
      </div>

      {/* Main Ledger Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Lookup expense entries..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-6 text-sm text-white placeholder:text-slate-700 outline-none w-80 transition-all font-medium"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto selection:bg-rose-500/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/10">
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Deployment Context</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">Vertical</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Execution Date</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Source Ledger</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-right">Magnitude ($)</th>
                <th className="px-8 py-5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
               {expenses.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center opacity-30">
                      <Receipt size={64} className="text-slate-600 mb-6" />
                      <p className="text-xs font-black uppercase tracking-[0.3em]">No expense records found</p>
                      <Link to="/expenses/create" className="mt-6 text-rose-500 hover:text-rose-400 font-black uppercase tracking-widest text-[10px]">Initialize First Entry</Link>
                    </div>
                  </td>
                </tr>
              ) : [...expenses].reverse().map((expense) => (
                <tr key={expense._id} className="hover:bg-rose-500/[0.015] transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-600 group-hover:text-rose-500 group-hover:scale-110 transition-all duration-500 shadow-inner">
                        <Receipt size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-black text-white uppercase tracking-tight mb-0.5">{expense.description}</p>
                        <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">ID: {expense._id.toString().slice(-8).toUpperCase()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-rose-500/20 bg-rose-500/5 text-rose-500">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center text-xs font-bold text-slate-400">
                       <Calendar size={14} className="mr-3 opacity-50" />
                       {new Date(expense.expenseDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3 text-indigo-400/80">
                       <Landmark size={14} />
                       <span className="text-[10px] font-black uppercase tracking-widest">{expense.account?.name || 'Unknown Ledger'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex flex-col items-end">
                       <span className="text-xl font-black text-white">-${expense.amount.toLocaleString()}</span>
                       <span className="text-[9px] text-slate-600 font-black uppercase tracking-tighter">Debit Vol.</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2">
                       <button 
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-600 hover:text-rose-500 hover:border-rose-500 transition-all shadow-inner"
                        title="Delete Record"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpenseList;
