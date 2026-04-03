import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, ArrowLeft, CheckCircle2, AlertCircle, 
  Save, Smartphone, Banknote, CreditCard, 
  Globe, ShieldCheck, Zap, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentMethodCreate = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Cash',
    details: '',
    isActive: true
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/payment-methods', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/payment-methods'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error initializing payment gateway');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/30">
      {/* Header Section */}
      <div className="flex items-center space-x-4">
        <Link to="/payment-methods" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Mount New Gateway</h1>
          <p className="text-slate-500 text-sm font-medium">Initialize a new financial entry point, mobile money integration, or bank channel.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* main Form Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">Gateway Online!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">The payment node has been successfully mounted and is ready for real-time transactions.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">
            {error && (
              <div className="flex items-center space-x-3 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-5 py-4 rounded-2xl text-sm font-bold">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Channel Identity */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Gateway Operator Name</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. EVC Plus Central"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 px-6 text-white font-black uppercase tracking-tight outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Operational Strategy</label>
                  <div className="grid grid-cols-2 gap-4">
                     {['Cash', 'Bank Transfer', 'Mobile Money', 'Debt'].map(strat => (
                       <button 
                        key={strat}
                        type="button"
                        onClick={() => setFormData({...formData, type: strat})}
                        className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${
                          formData.type === strat ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' : 'bg-slate-950 border-slate-800 text-slate-600 hover:border-slate-600'
                        }`}
                       >
                          {strat === 'Cash' && <Banknote size={20} />}
                          {strat === 'Bank Transfer' && <Globe size={20} />}
                          {strat === 'Mobile Money' && <Smartphone size={20} />}
                          {strat === 'Debt' && <CreditCard size={20} />}
                          <span className="text-[9px] font-black uppercase tracking-widest">{strat}</span>
                       </button>
                     ))}
                  </div>
                </div>
              </div>

              {/* Advanced Metadata */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Configuration Details (OPTIONAL)</label>
                  <textarea 
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="e.g. Merchant ID: #10293, Acc: 0102..."
                    rows="3"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 px-6 text-white font-medium outline-none transition-all placeholder:text-slate-800 resize-none"
                  />
                </div>

                <div className="flex items-center justify-between p-6 bg-slate-950/50 rounded-2xl border border-slate-800">
                   <div>
                     <p className="text-sm font-bold text-white">Active Node Deployment</p>
                     <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest">Toggle Gateway Visibility</p>
                   </div>
                   <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/payment-methods" className="text-slate-500 font-bold hover:text-white transition-colors text-sm uppercase tracking-widest">Discard Setup</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-4 uppercase tracking-[0.2em] text-xs"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none" />
                  <span>Mount Gateway</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 space-y-8 relative group overflow-hidden shadow-2xl">
             <ShieldCheck size={80} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-bold text-white flex items-center tracking-tight">
               <Info size={20} className="mr-4 text-indigo-400" />
               Channel Guard
             </h3>
             <ul className="space-y-5 text-slate-500 text-xs font-semibold leading-relaxed">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-indigo-500/20"></div>
                  <span><strong>Gateways</strong> act as primary input streams for POS transactions.</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-emerald-500/20"></div>
                  <span>Deactivated nodes will be hidden from the checkout interface.</span>
                </li>
             </ul>
          </div>

          <div className="bg-slate-950/20 border border-slate-800 rounded-3xl p-10">
             <div className="flex items-center space-x-3 mb-4">
                <Zap size={16} className="text-indigo-400" />
                <h3 className="text-xs font-black text-white uppercase tracking-widest">Network Impact</h3>
             </div>
             <p className="text-xs text-slate-600 leading-relaxed italic">
               Newly mounted gateways are immediately synchronized across all distributed cashier terminals.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodCreate;
