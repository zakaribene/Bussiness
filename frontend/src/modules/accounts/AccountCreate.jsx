import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Landmark, ArrowLeft, CheckCircle2, AlertCircle, 
  Save, Wallet, BookOpen, Layers, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AccountCreate = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Asset',
    openingBalance: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: name === 'openingBalance' ? parseFloat(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/accounts', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/accounts'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error initializing ledger account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/30">
      {/* Header Section */}
      <div className="flex items-center space-x-4">
        <Link to="/accounts" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Capital Initialization</h1>
          <p className="text-slate-500 text-sm font-medium">Create a new ledger entry to track specific asset categories, revenue streams, or liability positions.</p>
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
              <h2 className="text-3xl font-black text-white mb-3">Ledger Initialized!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">The account has been successfully mounted to the corporate financial system.</p>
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
              {/* Account Identity */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Legal Ledger Title</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <BookOpen size={20} />
                    </div>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Premier Bank Account"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-black uppercase tracking-tight outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Financial Classification</label>
                  <div className="relative">
                    <Layers className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white text-sm font-bold outline-none transition-all cursor-pointer appearance-none"
                    >
                      <option value="Asset">Asset Ledger</option>
                      <option value="Liability">Liability Ledger</option>
                      <option value="Income">Revenue Stream</option>
                      <option value="Expense">Expense Account</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Initial Capital */}
              <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Opening Equity ($)</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                      <Landmark size={22} />
                    </div>
                    <input 
                      type="number" 
                      name="openingBalance"
                      step="0.01"
                      value={formData.openingBalance}
                      onChange={handleChange}
                      placeholder="0.00"
                      className="w-full bg-slate-950 border-2 border-slate-800 focus:border-emerald-500 rounded-2xl py-5 pl-14 pr-6 text-white font-black text-3xl outline-none transition-all shadow-inner placeholder:text-slate-900"
                    />
                  </div>
                  <p className="text-[10px] text-slate-600 italic px-1 leading-relaxed">System will initialize with this balance. This value affects net asset reporting immediately.</p>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/accounts" className="text-slate-500 font-bold hover:text-white transition-colors text-sm uppercase tracking-widest">Discard Entry</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-4 uppercase tracking-[0.2em] text-xs"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none" />
                  <span>Mount Account</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 space-y-8 relative group overflow-hidden">
             <Wallet size={80} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-bold text-white flex items-center tracking-tight">
               <Info size={20} className="mr-4 text-indigo-400" />
               Logic Matrix
             </h3>
             <ul className="space-y-5 text-slate-500 text-xs font-semibold leading-relaxed">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-indigo-500/20"></div>
                  <span><strong>Assets</strong> track company owned value (Cash, Inventory).</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-emerald-500/20"></div>
                  <span><strong>Income</strong> accounts aggregate all POS revenue flows.</span>
                </li>
             </ul>
          </div>

          <div className="bg-gradient-to-tr from-indigo-500/[0.05] to-transparent border border-indigo-500/20 rounded-3xl p-10">
             <p className="text-[10px] text-slate-500 leading-relaxed font-black uppercase tracking-widest mb-4">Governance Warning</p>
             <p className="text-xs text-slate-600 leading-relaxed italic">
               Account initialization is a permanent ledger operation. Ensure classification accuracy to maintain balance sheet integrity.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountCreate;
