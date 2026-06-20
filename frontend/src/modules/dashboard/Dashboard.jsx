import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  TrendingUp, TrendingDown, ShoppingBag, 
  Users, DollarSign, Wallet, AlertTriangle, 
  ArrowUpRight, ArrowDownRight, Package,
  ShoppingCart, RefreshCw, BarChart3, Clock,
  Banknote, Smartphone, Landmark, CreditCard
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/dashboard', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (value) => `$${(Number(value) || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  const getPaymentIcon = (type) => {
    if (type === 'Cash') return Banknote;
    if (type === 'Bank Transfer') return Landmark;
    if (type === 'Mobile Money') return Smartphone;
    if (type === 'Debt') return CreditCard;
    return Wallet;
  };

  const getPaymentTone = (type) => {
    if (type === 'Cash') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (type === 'Bank Transfer') return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
    if (type === 'Mobile Money') return 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20';
    if (type === 'Debt') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[600px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20 selection:bg-indigo-500/20">
      
      {/* Dynamic Header Section */}
      <div className="flex justify-between items-end bg-slate-950/20 p-10 rounded-[60px] border border-white/[0.02] shadow-inner relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-1000">
            <LayoutDashboard size={120} />
         </div>
         <div>
            <div className="flex items-center space-x-3 mb-2">
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></div>
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live System Analytics</span>
            </div>
            <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Business Intelligence</h1>
            <p className="text-slate-500 text-sm font-medium tracking-wide">Real-time revenue monitoring, asset valuation, and inventory velocity monitoring.</p>
         </div>
         <button onClick={fetchStats} className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-slate-400 hover:text-indigo-400 transition-all hover:rotate-180 duration-700 shadow-xl active:scale-90">
            <RefreshCw size={24} />
         </button>
      </div>

      {/* High-Impact KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group shadow-2xl">
           <div className="absolute right-0 top-0 p-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700">
             <DollarSign size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Yield Revenue</p>
          <p className="text-4xl font-black text-white leading-none">${(stats?.kpis?.totalRevenue || 0).toLocaleString()}</p>
          <div className="mt-8 flex items-center text-[10px] text-emerald-500 font-bold uppercase tracking-wider bg-emerald-500/10 px-3 py-1 rounded-full w-max">
            <ArrowUpRight size={14} className="mr-1" /> +12.5% Growth
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group shadow-2xl">
           <div className="absolute right-0 top-0 p-6 text-rose-500/5 group-hover:scale-125 transition-transform duration-700">
             <TrendingDown size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Operational Outflow</p>
          <p className="text-4xl font-black text-white leading-none">${(stats?.kpis?.totalExpenses || 0).toLocaleString()}</p>
          <div className="mt-8 flex items-center text-[10px] text-rose-500 font-bold uppercase tracking-wider bg-rose-500/10 px-3 py-1 rounded-full w-max">
             <ArrowDownRight size={14} className="mr-1" /> Fixed & Var Costs
          </div>
        </div>

        <div className="bg-gradient-to-tr from-indigo-600/10 to-transparent border border-indigo-500/20 p-8 rounded-[40px] relative overflow-hidden group shadow-2xl">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Net Corporate Profit</p>
          <p className="text-4xl font-black text-white leading-none">${(stats?.kpis?.netProfit || 0).toLocaleString()}</p>
          <div className="mt-8 flex items-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider bg-indigo-500/10 px-3 py-1 rounded-full w-max">
             <TrendingUp size={14} className="mr-1" /> Profit Margin Optimized
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] relative overflow-hidden group shadow-2xl">
          {stats?.kpis?.lowStockCount > 0 && (
             <div className="absolute right-6 top-6 p-2 bg-rose-500/20 text-rose-500 rounded-full animate-bounce">
                <AlertTriangle size={16} />
             </div>
          )}
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Stock Health Node</p>
          <p className="text-4xl font-black text-white leading-none">{stats?.kpis?.totalProducts || 0}</p>
          <div className={`mt-8 flex items-center text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full w-max ${
            stats?.kpis?.lowStockCount > 0 ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'
          }`}>
             {stats?.kpis?.lowStockCount} Low Stock Assets
          </div>
        </div>
      </div>

      {/* Payment Method Balances */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Wallet size={20} className="text-emerald-400" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Payment Balances</span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">Payment Method Cashflow</h2>
            <p className="text-slate-500 text-sm font-medium mt-1">Sales and customer debt payments increase these balances; expenses decrease the selected account.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 min-w-full lg:min-w-[360px]">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Liquid Balance</p>
              <p className="text-2xl font-black text-emerald-400">{formatMoney(stats?.kpis?.totalPaymentBalance)}</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Customer Debt</p>
              <p className="text-2xl font-black text-amber-400">{formatMoney(stats?.kpis?.totalReceivables)}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {(stats?.paymentBalances || []).map((method) => {
            const Icon = getPaymentIcon(method.type);
            const tone = getPaymentTone(method.type);

            return (
              <div key={method._id} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${tone}`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest border border-slate-800 rounded-lg px-2 py-1">
                    {method.type}
                  </span>
                </div>
                <p className="text-sm font-black text-white uppercase tracking-tight truncate group-hover:text-indigo-300 transition-colors">{method.name}</p>
                <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mt-1">{method.accountName}</p>
                <div className="mt-5 pt-5 border-t border-slate-800/70 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Balance</p>
                    <p className={`text-2xl font-black ${method.type === 'Debt' ? 'text-amber-400' : 'text-white'}`}>
                      {formatMoney(method.balance)}
                    </p>
                  </div>
                  <Link to="/expenses/create" className="text-[9px] font-black text-slate-500 hover:text-rose-400 uppercase tracking-widest transition-colors">
                    Expense
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Transaction History Analytics */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[50px] overflow-hidden shadow-2xl flex flex-col p-10">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center">
                 <Clock size={20} className="mr-3 text-indigo-400" />
                 Transaction Timeline
              </h3>
              <Link to="/sales" className="text-xs font-black text-indigo-400 hover:text-white transition-colors uppercase tracking-widest border-b border-indigo-400/20 pb-0.5">Explore Ledger</Link>
           </div>
           
           <div className="space-y-4">
              {(stats?.recentSales || []).map((sale) => (
                <div key={sale._id} className="p-5 bg-slate-950/40 rounded-3xl border border-slate-800/50 flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                   <div className="flex items-center space-x-5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-500 group-hover:text-indigo-400 transition-colors shadow-inner">
                         <ShoppingCart size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-black text-white uppercase tracking-tight group-hover:text-indigo-400 transition-colors">{sale.customer?.name || 'Guest Walk-in'}</p>
                        <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">#{sale.invoiceNumber}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-lg font-black text-white">${(sale.totalAmount || 0).toFixed(2)}</p>
                      <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">{new Date(sale.createdAt).toLocaleTimeString()}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Top Products & Stock Velocity */}
        <div className="bg-slate-900 border border-slate-800 rounded-[50px] p-10 shadow-2xl flex flex-col relative overflow-hidden group">
           <div className="absolute right-0 top-0 p-10 opacity-5 group-hover:scale-125 transition-transform duration-1000">
             <BarChart3 size={100} />
           </div>
           <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8 relative z-10">Asset Velocity</h3>
           
           <div className="space-y-8 relative z-10">
              {(stats?.topProducts || []).map((prod, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                    <span className="text-slate-400 truncate w-32">{prod.name}</span>
                    <span className="text-white">{prod.sold} Units Sold</span>
                  </div>
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                    <div 
                      className={`h-full bg-gradient-to-r from-indigo-600 to-indigo-400 transition-all duration-1000`} 
                      style={{ width: `${Math.min(100, (prod.sold / 100) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
           </div>

           <div className="mt-12 p-6 bg-slate-950/50 rounded-3xl border border-slate-800/40">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2 font-mono">Decision Intelligence</p>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold italic">
                Restock top velocity assets immediately to avoid opportunity costs on the next trade cycle.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

// Shorthand for icon used 
const LayoutDashboard = ({ size, className }) => (
  <BarChart3 size={size} className={className} />
);

export default Dashboard;
