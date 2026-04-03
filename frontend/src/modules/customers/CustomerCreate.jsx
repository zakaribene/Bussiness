import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, Phone, Mail, MapPin, 
  ArrowLeft, CheckCircle2, AlertCircle, 
  Save, UserPlus, Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerCreate = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/customers', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/customers'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating customer profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/30">
      {/* Header Section */}
      <div className="flex items-center space-x-4">
        <Link to="/customers" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Onboard New Client</h1>
          <p className="text-slate-500 text-sm font-medium">Create a new customer profile for debt reconciliation and loyalty rewards.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main form Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">Profile Synthesized!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">The customer has been successfully integrated into your network database.</p>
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
              {/* Primary Identity */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Legal Name / Entity</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <User size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Abdullahi Mohamed"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-bold outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Phone Number (UNIQUE REF)</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Phone size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +252 61..."
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-mono outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>
              </div>

              {/* Secondary Details */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Electronic Mail (OPTIONAL)</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Mail size={18} />
                    </div>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. client@network.com"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-medium outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Physical Address / Locate</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <MapPin size={18} />
                    </div>
                    <textarea 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Mogadishu, Somalia"
                      rows="1"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-medium outline-none transition-all placeholder:text-slate-800 resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/customers" className="text-slate-500 font-bold hover:text-white transition-colors text-sm underline-offset-4 hover:underline">Discard Changes</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-3 uppercase tracking-widest text-xs"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none"/>
                  <span>Register Profile</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Info Sidebar Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative group overflow-hidden">
             <UserPlus size={64} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-bold text-white flex items-center">
               <Info size={18} className="mr-3 text-indigo-400" />
               Client Context
             </h3>
             <ul className="space-y-4 text-slate-500 text-[11px] font-medium leading-relaxed">
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Phone numbers are used as primary identifiers for debt lookup.</span>
               </li>
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Registered customers accrue loyalty points on every purchase.</span>
               </li>
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Address info is vital for managing long-term credit relationships.</span>
               </li>
             </ul>
          </div>

          <div className="bg-gradient-to-tr from-indigo-500/10 to-transparent border border-indigo-500/20 rounded-3xl p-8">
             <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4">Pro Strategy</h3>
             <p className="text-xs text-slate-500 leading-relaxed font-semibold">
               Capturing accurate customer intel allows for sophisticated debt recovery strategies and personalized behavioral marketing.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerCreate;
