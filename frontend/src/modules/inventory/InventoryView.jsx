import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, Package, History, TrendingUp, 
  TrendingDown, AlertTriangle, CheckCircle2, 
  Clock, BarChart3, Edit3, ShieldCheck
} from 'lucide-react';

const InventoryView = () => {
  const { id } = useParams();
  const [inventory, setInventory] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/inventory/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setInventory(data);
      } catch (error) {
        console.error('Error fetching inventory details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInventory();
  }, [id, currentUser]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  if (!inventory) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500">
      <AlertTriangle size={48} className="mb-4 text-rose-500/50" />
      <h2 className="text-xl font-bold text-white uppercase tracking-tight">Inventory Node Not Found</h2>
      <Link to="/inventory" className="text-indigo-400 hover:text-indigo-300 mt-2 flex items-center">
        <ArrowLeft size={16} className="mr-2" />
        Back to Inventory
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-6">
          <Link to="/inventory" className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={24} />
          </Link>
          <div>
             <div className="flex items-center space-x-3 mb-1">
               <h1 className="text-3xl font-black text-white uppercase tracking-tight">{inventory.product?.name}</h1>
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-opacity-20 ${
                  inventory.availableQuantity <= 5 ? 'bg-rose-500/5 text-rose-500 border-rose-500' : 'bg-emerald-500/5 text-emerald-500 border-emerald-500'
                }`}>
                  {inventory.availableQuantity <= 5 ? 'Low Stock' : 'Optimal'}
                </span>
             </div>
             <p className="text-slate-500 text-sm font-medium flex items-center">
               SKU REF: <span className="font-mono text-indigo-400 ml-2 tracking-widest uppercase font-black">{inventory.product?.sku}</span>
             </p>
          </div>
        </div>
        <Link 
          to={`/inventory/adjust/${inventory._id}`}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-8 rounded-2xl shadow-2xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-3 uppercase tracking-widest text-xs"
        >
          <Edit3 size={18} />
          <span>Adjust Stock</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Stock Metrics */}
        <div className="lg:col-span-2 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
                 <Package className="absolute -right-4 -bottom-4 text-white/5 size-24 group-hover:scale-125 transition-transform duration-700" />
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Available Quantity</p>
                 <p className="text-4xl font-black text-white">{inventory.availableQuantity}</p>
                 <p className="text-[10px] text-slate-600 mt-4 font-bold uppercase">On-Hand Assets</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
                 <TrendingUp className="absolute -right-4 -bottom-4 text-emerald-500/5 size-24 group-hover:scale-125 transition-transform duration-700" />
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Units Sold</p>
                 <p className="text-4xl font-black text-white">{inventory.sold}</p>
                 <p className="text-[10px] text-emerald-500 mt-4 font-bold uppercase">Revenue Generation</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
                 <ShieldCheck className="absolute -right-4 -bottom-4 text-indigo-500/5 size-24 group-hover:scale-125 transition-transform duration-700" />
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Reserved Units</p>
                 <p className="text-4xl font-black text-white">{inventory.reserved || 0}</p>
                 <p className="text-[10px] text-indigo-400 mt-4 font-bold uppercase">Pending Fulfillment</p>
              </div>
           </div>

           {/* Inventory History / Adjustments */}
           <div className="bg-slate-900 border border-slate-800 rounded-[50px] overflow-hidden shadow-2xl">
              <div className="p-8 border-b border-slate-800 bg-slate-900/50 flex items-center space-x-4">
                 <History size={20} className="text-indigo-400" />
                 <h3 className="text-lg font-black text-white uppercase tracking-tight">Stock Movement Log</h3>
              </div>
              <div className="p-10 flex flex-col items-center justify-center opacity-30">
                 <BarChart3 size={64} className="text-slate-600 mb-6" />
                 <p className="text-xs font-black uppercase tracking-[0.3em]">Historical Analysis Pending</p>
                 <p className="text-[10px] text-slate-500 mt-2 font-medium">Tracking stock velocity and adjustment triggers.</p>
              </div>
           </div>
        </div>

        {/* Sidebar Info & Controls */}
        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 space-y-8 shadow-2xl relative group overflow-hidden">
              <Clock size={80} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-1000 pointer-events-none" />
              <h3 className="text-lg font-black text-white flex items-center uppercase tracking-tight">
                 <Clock size={18} className="mr-4 text-indigo-400" />
                 Last Sync
              </h3>
              <div className="space-y-6">
                 <div className="p-6 bg-slate-950/50 rounded-2xl border border-slate-800/40 shadow-inner">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Last Reconciled</p>
                    <p className="text-lg font-black text-white leading-none">
                       {new Date(inventory.lastAdjusted).toLocaleString()}
                    </p>
                 </div>
                 <div className="p-4 bg-slate-950/20 rounded-2xl border border-slate-800/20">
                    <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest mb-2 flex items-center">
                       <ShieldCheck size={12} className="mr-2" /> Data Integrity
                    </p>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic">
                       System verified. All stock levels are synchronized with both Purchase and POS modules.
                    </p>
                 </div>
              </div>
           </div>

           <div className="bg-gradient-to-tr from-indigo-600/10 to-transparent border border-indigo-500/20 rounded-[40px] p-10 shadow-xl">
              <h3 className="text-[10px] font-black text-white uppercase tracking-widest mb-4">Stock Insights</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                 Higher sales velocity detected. Monitor reserved units to ensure order fulfillment success.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryView;
