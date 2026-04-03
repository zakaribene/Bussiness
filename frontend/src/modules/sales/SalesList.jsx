import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, ShoppingCart, Calendar, User, 
  CreditCard, ChevronRight, Hash, ExternalLink, 
  Filter, CheckCircle2, AlertCircle, Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SalesList = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/sales', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSales(data);
    } catch (error) {
      console.error('Error fetching sales:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Sales Ledger</h1>
          <p className="text-slate-400">Complete transaction history, revenue tracking, and payment status monitoring.</p>
        </div>
        <Link 
          to="/sales/pos"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-2"
        >
          <ShoppingCart size={20} />
          <span>Launch POS</span>
        </Link>
      </div>

      {/* Main Table Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-4">
             <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search by Invoice # or Customer..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 outline-none w-80 transition-all"
              />
            </div>
            <button className="text-slate-400 hover:text-white text-xs font-bold flex items-center px-4 py-2 rounded-lg bg-slate-800/10 hover:bg-slate-800 transition-all border border-slate-800">
              <Filter size={14} className="mr-2" />
              Filter by Status
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/20">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Invoice Ref</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Client Name</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Sale Date</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">SKU Count</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Revenue ($)</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Payment Status</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
               {sales.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 mb-4 opacity-50">
                        <ShoppingCart size={32} />
                      </div>
                      <p className="text-slate-400 font-bold">No sales records found</p>
                      <p className="text-slate-600 text-sm mt-1">Ready to process orders? Launch the POS system to begin.</p>
                      <Link to="/sales/pos" className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-bold flex items-center">
                         Go to POS <ChevronRight size={14} className="ml-1" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : sales.map((sale) => (
                <tr key={sale._id} className="hover:bg-indigo-600/[0.02] transition-all group">
                   <td className="px-6 py-5 text-center">
                    <div className="font-mono text-[11px] text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded inline-block border border-indigo-500/10">
                      #{sale.invoiceNumber}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400">
                        <User size={14} />
                      </div>
                      <span className="text-sm font-bold text-white uppercase tracking-tight">
                        {sale.customer?.name || 'Walk-in Guest'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center text-slate-400 text-xs">
                       <Calendar size={14} className="mr-2 opacity-50" />
                       {new Date(sale.saleDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                     <span className="text-xs font-bold text-slate-300">
                        {sale.items?.reduce((acc, item) => acc + item.quantity, 0) || 0} Units
                     </span>
                  </td>
                  <td className="px-6 py-5 text-right font-black text-white text-sm">
                    ${(sale.totalAmount || 0).toFixed(2)}
                  </td>
                   <td className="px-6 py-5 text-center">
                     <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-opacity-20 ${
                       sale.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500' : 
                       sale.paymentStatus === 'Partial' ? 'bg-amber-500/10 text-amber-400 border-amber-500' :
                       'bg-rose-500/10 text-rose-400 border-rose-500'
                     }`}>
                       {sale.paymentStatus}
                     </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <Link 
                      to={`/sales/view/${sale._id}`}
                      className="inline-flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 font-bold text-[11px] uppercase tracking-widest py-2 px-3 rounded-lg hover:bg-indigo-500/5 transition-all"
                    >
                      <span>Receipt</span>
                      <ExternalLink size={14} />
                    </Link>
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

export default SalesList;
