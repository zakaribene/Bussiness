import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  BarChart3, TrendingUp, TrendingDown, 
  DollarSign, PieChart, Calendar, RefreshCw, 
  ArrowUpRight, ArrowDownRight, Package, ShoppingCart
} from 'lucide-react';

const ReportView = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const { user: currentUser } = useAuth();

  const fetchReport = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:5000/api/reports/summary', {
        headers: { Authorization: `Bearer ${currentUser.token}` },
        params: dateRange
      });
      setReport(data);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [currentUser]);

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
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Business Intelligence</h1>
          <p className="text-slate-500 text-sm font-medium">Quantitative analysis of revenue streams, operational costs, and asset health.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex bg-slate-900 border border-slate-800 rounded-2xl p-1">
              <input 
                type="date" 
                className="bg-transparent border-none text-xs font-bold text-slate-400 p-2 outline-none cursor-pointer"
                value={dateRange.startDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
              />
              <span className="text-slate-700 self-center">/</span>
              <input 
                type="date" 
                className="bg-transparent border-none text-xs font-bold text-slate-400 p-2 outline-none cursor-pointer"
                value={dateRange.endDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
              />
           </div>
           <button 
            onClick={fetchReport}
            className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg transition-all active:scale-95"
           >
             <RefreshCw size={20} />
           </button>
        </div>
      </div>

      {/* KPI Overlays */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 text-emerald-500/5 group-hover:scale-125 transition-transform duration-700">
             <TrendingUp size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Gross Yield Revenue</p>
          <p className="text-4xl font-black text-white leading-none">${report?.revenue.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[11px] text-emerald-500 font-black uppercase tracking-wider">
            <ArrowUpRight size={14} className="mr-1" /> Revenue Scaling
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 text-rose-500/5 group-hover:scale-125 transition-transform duration-700">
             <TrendingDown size={80} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Operational Outflow</p>
          <p className="text-4xl font-black text-white leading-none">${(report?.purchase + report?.expense).toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[11px] text-rose-500 font-black uppercase tracking-wider">
            <ArrowDownRight size={14} className="mr-1" /> Margin Pressure
          </div>
        </div>

        <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Net Performance</p>
          <p className="text-4xl font-black text-white leading-none">${report?.netProfit.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[11px] text-indigo-400 font-black uppercase tracking-wider">
            <PieChart size={14} className="mr-1" /> Profit Delta
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Stock Asset Valuation</p>
          <p className="text-4xl font-black text-white leading-none">${report?.stockValue.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[11px] text-slate-500 font-black uppercase tracking-wider">
            <Package size={14} className="mr-1" /> Inventory Equity
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Transaction Velocity */}
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 flex flex-col justify-between group overflow-hidden relative">
           <div className="absolute right-0 top-0 p-10 text-indigo-500/5 group-hover:scale-125 transition-transform duration-1000">
              <BarChart3 size={150} />
           </div>
           <div className="relative z-10">
              <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Trade Velocity</h3>
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">Aggregate Transaction Count</p>
           </div>
           <div className="grid grid-cols-2 gap-6 mt-12 relative z-10">
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800/50">
                 <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Sale Invoices</p>
                 <p className="text-3xl font-black text-white">{report?.salesCount}</p>
              </div>
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800/50">
                 <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Purchase Orders</p>
                 <p className="text-3xl font-black text-white">{report?.purchaseCount}</p>
              </div>
           </div>
        </div>

        {/* Cost Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 flex flex-col group overflow-hidden relative">
           <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Capital Allocation</h3>
           <div className="space-y-6">
              <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <span>Inventory Re-stocking</span>
                    <span className="text-white">${report?.purchase.toLocaleString()}</span>
                 </div>
                 <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${Math.min(100, (report?.purchase / (report?.purchase + report?.expense || 1)) * 100)}%` }}></div>
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <span>Operational Overheads</span>
                    <span className="text-white">${report?.expense.toLocaleString()}</span>
                 </div>
                 <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.min(100, (report?.expense / (report?.purchase + report?.expense || 1)) * 100)}%` }}></div>
                 </div>
              </div>
           </div>
           <div className="mt-auto pt-10 text-[10px] text-slate-600 uppercase font-bold text-center italic tracking-tighter">
             Financial ratios reflect system-wide data points from active ledgers.
           </div>
        </div>
      </div>
    </div>
  );
};

export default ReportView;
