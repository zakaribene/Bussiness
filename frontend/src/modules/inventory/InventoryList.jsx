import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, Package, ArrowUpRight, 
  ArrowDownRight, BarChart3, AlertTriangle, 
  Settings2, ExternalLink, RefreshCw, Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

const InventoryList = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/inventory', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setInventory(data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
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
      <div className="flex justify-between items-end bg-slate-950/20 p-6 rounded-3xl border border-white/[0.02]">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Stock Logistics</h1>
          <p className="text-slate-500 text-sm font-medium">Real-time inventory levels, stock valuation, and algorithmic supply alerts.</p>
        </div>
        <button 
          onClick={fetchInventory}
          className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all hover:rotate-180 duration-500"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 text-indigo-500/5 group-hover:scale-125 transition-transform">
             <BarChart3 size={64} />
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Stock Value</p>
          <p className="text-3xl font-black text-white leading-none">${inventory.reduce((acc, i) => acc + i.stockValue, 0).toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
            <ArrowUpRight size={14} className="mr-1" /> Equity Growth
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Available Units</p>
          <p className="text-3xl font-black text-white leading-none">{inventory.reduce((acc, i) => acc + i.availableQuantity, 0).toLocaleString()}</p>
          <div className="mt-4 flex items-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
             <Layers size={14} className="mr-1" /> In Circulation
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Low Stock Hazards</p>
          <p className={`text-3xl font-black leading-none ${inventory.filter(i => i.availableQuantity <= i.lowStockAlert).length > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {inventory.filter(i => i.availableQuantity <= i.lowStockAlert).length}
          </p>
          <div className="mt-4 flex items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
             <AlertTriangle size={14} className="mr-1" /> Alert Threshold
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Items Sold (MTD)</p>
          <p className="text-3xl font-black text-white leading-none">{inventory.reduce((acc, i) => acc + (i.sold || 0), 0)}</p>
          <div className="mt-4 flex items-center text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
             <ArrowUpRight size={14} className="mr-1" /> Revenue Velocity
          </div>
        </div>
      </div>

      {/* Dynamic Table Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden shadow-2xl relative">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Lookup by SKU identifier..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-6 text-sm text-white placeholder:text-slate-700 outline-none w-80 transition-all font-medium"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto selection:bg-indigo-500/30">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/20">
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Product SKU</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">In Stock</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">Reserved</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-right">Value ($)</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] text-center">Health</th>
                <th className="px-8 py-5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {inventory.map((item) => (
                <tr key={item._id} className="hover:bg-indigo-500/[0.01] transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-600 group-hover:text-indigo-400 group-hover:scale-110 transition-all border border-slate-800">
                        <Package size={22} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white mb-0.5">{item.product?.name || 'Archived SKU'}</p>
                        <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">{item.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-xl font-black text-white">{item.availableQuantity}</span>
                    <span className="text-[10px] text-slate-600 ml-1 font-bold">QTY</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className="text-xs font-bold text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded-lg border border-indigo-500/10 uppercase tracking-widest">{item.reserved || 0} RSV</span>
                  </td>
                  <td className="px-8 py-6 text-right font-black text-white text-sm">
                    ${item.stockValue.toLocaleString()}
                  </td>
                  <td className="px-8 py-6 text-center">
                    {item.availableQuantity <= item.lowStockAlert ? (
                       <div className="inline-flex items-center space-x-2 text-rose-500 bg-rose-500/5 py-1 px-3 rounded-full border border-rose-500/20">
                          <AlertTriangle size={12} className="animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Crucial Level</span>
                       </div>
                    ) : (
                      <div className="inline-flex items-center space-x-2 text-emerald-400 bg-emerald-500/5 py-1 px-3 rounded-full border border-emerald-500/20">
                          <BarChart3 size={12} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Healthy</span>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2">
                       <Link 
                        to={`/inventory/adjust/${item._id}`}
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-white hover:border-indigo-500 transition-all shadow-inner group/btn"
                        title="Manual Adjustment"
                      >
                        <Settings2 size={16} />
                      </Link>
                      <Link 
                        to={`/products/view/${item.product?._id}`}
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-white hover:border-emerald-500 transition-all shadow-inner"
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

export default InventoryList;
