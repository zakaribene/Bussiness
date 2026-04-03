import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, CreditCard, Calendar, User, 
  Hash, Package, Truck, Printer, FileText,
  AlertCircle, CheckCircle2, ChevronRight
} from 'lucide-react';

const PurchaseView = () => {
  const { id } = useParams();
  const [purchase, setPurchase] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchPurchase = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/purchase/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setPurchase(data);
      } catch (error) {
        console.error('Error fetching purchase:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPurchase();
  }, [id, currentUser]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  if (!purchase) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500 font-sans">
      <AlertCircle size={48} className="mb-4 text-rose-500/50" />
      <h2 className="text-xl font-bold text-white">Purchase Manifest Not Found</h2>
      <Link to="/purchase" className="text-indigo-400 hover:text-indigo-300 mt-2 flex items-center">
        <ArrowLeft size={16} className="mr-2" />
        Back to History
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <Link to="/purchase" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
             <div className="flex items-center space-x-3 mb-1">
               <h1 className="text-3xl font-bold text-white">Acquisition Manifest</h1>
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-opacity-20 ${
                  purchase.status === 'Received' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500' : 
                  purchase.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500' :
                  'bg-slate-500/10 text-slate-400 border-slate-500'
                }`}>
                  {purchase.status}
                </span>
             </div>
             <p className="text-slate-500 text-sm font-medium flex items-center">
               Ref: <span className="font-mono text-indigo-400 ml-2 tracking-widest uppercase">#{purchase.referenceNo || purchase._id.slice(-8).toUpperCase()}</span>
             </p>
          </div>
        </div>
        <div className="flex space-x-3">
           <button className="flex-1 md:flex-none px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-bold hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-2 shadow-lg">
             <Printer size={18} />
             <span>Print Receipt</span>
           </button>
           <button className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold transition-all flex items-center justify-center space-x-2 shadow-xl shadow-indigo-500/20 active:scale-95">
             <FileText size={18} />
             <span>Export PDF</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Manifest Item Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
           <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center space-x-4">
              <Package size={20} className="text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Procurement Line Items</h3>
           </div>
           
           <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/20">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Product SKU</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Qty</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Unit cost</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {purchase.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-indigo-600/[0.01] transition-all group">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-600 group-hover:text-indigo-400 transition-colors">
                            <Package size={14} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white group-hover:text-indigo-400 transition-colors">{item.product?.name || 'Unknown Product'}</p>
                            <p className="text-[10px] text-slate-500 font-mono tracking-tighter">{item.product?.sku || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-300 text-sm">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-slate-400 text-xs">
                        ${(item.costPrice || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right font-black text-white text-sm">
                        ${(item.quantity * item.costPrice).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>

           {/* Summary Calculation Area */}
           <div className="p-8 bg-slate-950/30 border-t border-slate-800 space-y-4">
              <div className="flex justify-between items-center text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                <span>Purchase Subtotal</span>
                <span className="text-white text-xs">${(purchase.totalCost || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-indigo-400 font-black uppercase tracking-widest text-xs border-t border-slate-800 pt-4">
                <span className="flex items-center"><CheckCircle2 size={14} className="mr-2" /> Final Balanced Amount</span>
                <span className="text-2xl text-white font-black leading-none">${(purchase.totalCost || 0).toFixed(2)}</span>
              </div>
           </div>
        </div>

        {/* Sidebar Context Cards */}
        <div className="space-y-6">
           {/* Supplier Info */}
           <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative group overflow-hidden">
              <User size={80} className="absolute -right-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
              <h3 className="text-lg font-bold text-white flex items-center">
                <Truck size={20} className="mr-3 text-indigo-400" />
                Entity Details
              </h3>
              <div className="space-y-5">
                 <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-600">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Acquired From</p>
                      <p className="text-sm font-bold text-white uppercase tracking-tight">{purchase.supplier}</p>
                    </div>
                 </div>

                 <div className="flex items-center space-x-4 px-2 translate-x-2">
                    <Calendar size={18} className="text-slate-600" />
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Entry Date</p>
                      <p className="text-xs font-bold text-slate-300">{new Date(purchase.purchaseDate).toLocaleDateString()}</p>
                    </div>
                 </div>

                 <div className="flex items-center space-x-4 px-2 translate-x-2">
                    <CreditCard size={18} className="text-slate-600" />
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Payment Strategy</p>
                      <p className="text-xs font-bold text-indigo-400 capitalize">{purchase.paymentMethod}</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Quick Stats Sidebar Item */}
           <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-8">
              <h3 className="text-sm font-bold text-white mb-2">Acquisition Impact</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                This procurement batch increased available inventory by <span className="text-indigo-400">{purchase.items.length} unique SKU types</span> and boosted system stock value by <span className="text-white">${(purchase.totalCost || 0).toFixed(2)}</span>.
              </p>
              <div className="mt-6 pt-6 border-t border-indigo-500/10">
                 <Link to="/inventory" className="text-indigo-400 text-[10px] font-black uppercase tracking-widest flex items-center hover:text-white transition-colors">
                    Check Inventory Levels <ChevronRight size={12} className="ml-1" />
                 </Link>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseView;
