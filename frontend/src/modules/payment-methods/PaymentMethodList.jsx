import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, CreditCard, Banknote, 
  Smartphone, Hash, CheckCircle2, XCircle,
  MoreHorizontal, Settings2, Trash2, ShieldCheck,
  Zap, Globe, LayoutGrid
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentMethodList = () => {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/payment-methods', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setPaymentMethods(data);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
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
    <div className="space-y-8 animate-in fade-in duration-500 pb-12 selection:bg-indigo-500/20">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Payment Gateways</h1>
          <p className="text-slate-500 text-sm font-medium">Configure multi-channel payment reception, mobile money integrations, and vault settings.</p>
        </div>
        <Link 
          to="/payment-methods/create"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-8 rounded-2xl shadow-2xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-3 uppercase tracking-widest text-xs"
        >
          <Plus size={18} />
          <span>Mount Gateway</span>
        </Link>
      </div>

      {/* Gateway Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paymentMethods.length === 0 ? (
           <div className="col-span-full py-20 bg-slate-900/50 border border-slate-800 rounded-[32px] flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center text-slate-600 mb-6 group hover:scale-110 transition-transform">
                <LayoutGrid size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">No Active Gateways</h3>
              <p className="text-slate-500 max-w-xs mx-auto mb-6">Initialize your first payment channel to begin processing POS transactions.</p>
              <Link to="/payment-methods/create" className="text-indigo-400 font-black uppercase tracking-widest text-[10px] hover:text-white transition-colors">Setup Now</Link>
           </div>
        ) : paymentMethods.map((method) => (
          <div key={method._id} className="bg-slate-900 border border-slate-800 rounded-[32px] p-8 relative overflow-hidden group shadow-2xl hover:border-indigo-500/50 transition-all">
             {/* Dynamic background effect */}
             <div className="absolute right-0 top-0 p-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-1000">
                {method.type === 'Cash' && <Banknote size={80} />}
                {method.type === 'Bank Transfer' && <Globe size={80} />}
                {method.type === 'Mobile Money' && <Smartphone size={80} />}
                {method.type === 'Debt' && <CreditCard size={80} />}
             </div>

             <div className="flex items-center justify-between mb-8 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 shadow-inner ${
                  method.isActive ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'
                }`}>
                   {method.type === 'Cash' && <Banknote size={24} />}
                   {method.type === 'Bank Transfer' && <ShieldCheck size={24} />}
                   {method.type === 'Mobile Money' && <Smartphone size={24} />}
                   {method.type === 'Debt' && <CreditCard size={24} />}
                </div>
                <div className="flex flex-col items-end">
                   <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] mb-2 border ${
                     method.isActive ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/5 text-rose-500 border-rose-500/20'
                   }`}>
                     {method.isActive ? 'Active Node' : 'Suspended'}
                   </span>
                   <p className="text-[10px] font-mono text-slate-600 font-bold tracking-tighter">ID: {method._id.toString().slice(-8).toUpperCase()}</p>
                </div>
             </div>

             <div className="space-y-2 relative z-10">
                <h3 className="text-xl font-black text-white hover:text-indigo-400 transition-colors uppercase tracking-tight">{method.name}</h3>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{method.type} CHANNEL</p>
             </div>

             <div className="mt-8 pt-8 border-t border-slate-800/50 flex items-center justify-between relative z-10">
                <div className="flex items-center text-slate-400 space-x-2">
                   <Zap size={14} className="text-indigo-500 group-hover:animate-pulse" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Low Latency</span>
                </div>
                <div className="flex space-x-2">
                   <button className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-600 hover:text-white transition-all shadow-inner">
                      <Settings2 size={16} />
                   </button>
                   <button className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-600 hover:text-rose-500 transition-all shadow-inner">
                      <Trash2 size={16} />
                   </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodList;
