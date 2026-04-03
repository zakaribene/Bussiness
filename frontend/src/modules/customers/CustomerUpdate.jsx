import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  User, Phone, Mail, MapPin, 
  ArrowLeft, CheckCircle2, AlertCircle, 
  Save, UserCog, Info, History, CreditCard
} from 'lucide-react';

const CustomerUpdate = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    totalDebt: 0,
    loyaltyPoints: 0
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/customers', {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        const currentCust = data.find(c => c._id === id);
        if (currentCust) setFormData(currentCust);
      } catch (err) {
        console.error('Error fetching customer:', err);
        setError('Could not load profile data.');
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [id, currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await axios.put(`http://localhost:5000/api/customers/${id}`, formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/customers'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/30">
      {/* Header Section */}
      <div className="flex items-center space-x-4">
        <Link to="/customers" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Refine Client Data</h1>
          <p className="text-slate-500 text-sm font-medium">Update identity markers and contact intelligence for <span className="text-indigo-400 font-bold">{formData.name}</span>.</p>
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
              <h2 className="text-3xl font-black text-white mb-3">Snapshot Synced!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">Profile modifications have been recorded across the network ledger.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="flex items-center space-x-3 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-5 py-4 rounded-2xl text-sm font-bold">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Primary Identity</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-bold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Contact Reference</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Phone size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-mono outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Communication Channel</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Mail size={18} />
                    </div>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-medium outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Localization / Map</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <MapPin size={18} />
                    </div>
                    <textarea 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="1"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-medium outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Metadata (Read-Only here) */}
            <div className="grid grid-cols-2 gap-6 p-6 rounded-3xl bg-slate-950/30 border border-slate-800/40">
               <div>
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1 block">Receivable Equity</label>
                  <div className="text-2xl font-black text-rose-500">${formData.totalDebt.toLocaleString()}</div>
               </div>
               <div>
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1 block">Incentive XP Balance</label>
                  <div className="text-2xl font-black text-indigo-400">{formData.loyaltyPoints.toLocaleString()}</div>
               </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/customers" className="text-slate-500 font-bold hover:text-white transition-colors text-sm">Cancel Refinement</Link>
              <button 
                type="submit" 
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-3 uppercase tracking-widest text-xs"
              >
                {saving ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none" />
                  <span>Update Profile</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative group overflow-hidden">
             <UserCog size={64} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-bold text-white flex items-center">
               <Info size={18} className="mr-3 text-indigo-400" />
               Profile Integrity
             </h3>
             <ul className="space-y-4 text-slate-500 text-[11px] font-medium leading-relaxed">
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Debt/Points are updated primarily through transaction logs.</span>
               </li>
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Updating phone numbers may affect historical lookup links.</span>
               </li>
             </ul>
          </div>

          <div className="bg-slate-950/20 border border-slate-800 rounded-3xl p-8">
             <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center">
               <History size={16} className="mr-2 text-indigo-400" /> Interaction Log
             </h3>
             <div className="space-y-3">
               <button className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition-all group">
                  <div className="flex items-center space-x-3">
                    <CreditCard size={14} className="text-slate-500 group-hover:text-indigo-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase">View Debt Ledger</span>
                  </div>
                  <Save size={14} className="text-slate-700 group-hover:text-white border-none" />
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerUpdate;
