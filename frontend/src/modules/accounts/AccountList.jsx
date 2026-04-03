import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, Wallet, Landmark, 
  TrendingUp, TrendingDown, ChevronRight, 
  ExternalLink, Layers, RefreshCw, BarChart4,
  ArrowUpRight, ArrowDownLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AccountList = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/accounts', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setAccounts(data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalAssets = accounts.filter(a => a.type === 'Asset').reduce((acc, a) => acc + a.balance, 0);
  const totalIncome = accounts.filter(a => a.type === 'Income').reduce((acc, a) => acc + a.balance, 0);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12 selection:bg-indigo-500/20">
      {/* Header Section */}
      <div className="flex justify-between items-end bg-slate-950/20 p-8 rounded-[40px] border border-white/[0.02]">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Financial Ledger</h1>
          <p className="text-slate-500 text-sm font-medium">Monitoring capital flow, asset valuation, and revenue distribution across all corporate handles.</p>
        </div>
        <div className="flex items-center gap-3">
           <button onClick={fetchAccounts} className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all hover:rotate-180 duration-700 active:scale-90">
             <RefreshCw size={20} />
           </button>
           <Link 
            to="/accounts/create"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-8 rounded-2xl shadow-2xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-3 uppercase tracking-widest text-xs"
           >
            <Plus size={18} />
            <span>Initialize Account</span>
           </Link>
        </div>
      </div>

      {/* Financial Health Hub */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 text-emerald-500/5 group-hover:scale-125 transition-transform">
             <BarChart4 size={64} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Liquid Assets</p>
          <p className="text-3xl font-black text-white leading-none">${totalAssets.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
            <ArrowUpRight size={14} className="mr-1" /> Capital Inflow
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
           <div className="absolute right-0 top-0 p-4 text-indigo-500/5 group-hover:scale-125 transition-transform">
             <TrendingUp size={64} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Gross System Revenue</p>
          <p className="text-3xl font-black text-white leading-none">${totalIncome.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
             <TrendingUp size={14} className="mr-1" /> Revenue Scaling
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Active Accounts</p>
          <p className="text-3xl font-black text-white leading-none">{accounts.length}</p>
          <div className="mt-4 flex items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
             <Layers size={14} className="mr-1" /> Integrated Ledgers
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-2">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time Syncing</p>
            </div>
            <p className="text-[11px] text-slate-600 font-medium leading-relaxed uppercase tracking-tighter">Synchronized with MERN backend cluster for maximum consistency.</p>
        </div>
      </div>

      {/* Main Ledger Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden shadow-2xl relative">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Lookup account identifier..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-6 text-sm text-white placeholder:text-slate-700 outline-none w-80 transition-all font-medium"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/10">
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Ledger Identity</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">Class</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-right">Balance Position</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">Velocity</th>
                <th className="px-8 py-5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {accounts.map((account) => (
                <tr key={account._id} className="hover:bg-indigo-500/[0.015] transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 group-hover:text-indigo-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                        {account.type === 'Asset' ? <Landmark size={22} /> : <Wallet size={22} />}
                      </div>
                      <div>
                        <p className="text-sm font-black text-white uppercase tracking-tight mb-0.5">{account.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">ID: {account._id.toString().slice(-8)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-opacity-20 ${
                      account.type === 'Asset' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500' :
                      account.type === 'Income' ? 'bg-indigo-500/5 text-indigo-400 border-indigo-500' :
                      'bg-slate-500/5 text-slate-500 border-slate-500'
                    }`}>
                      {account.type}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex flex-col items-end">
                       <span className="text-xl font-black text-white">${account.balance.toLocaleString()}</span>
                       <span className="text-[9px] text-slate-600 font-black uppercase tracking-tighter">Current Position</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                     <div className="flex items-center justify-center text-emerald-400 space-x-1.5">
                        <TrendingUp size={14} />
                        <span className="text-[10px] font-black tracking-widest uppercase">Active</span>
                     </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2">
                       <Link 
                        to={`/accounts/view/${account._id}`}
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-white hover:border-indigo-500 transition-all shadow-inner group/btn"
                        title="View Ledger"
                      >
                        <ExternalLink size={16} />
                      </Link>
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

export default AccountList;
