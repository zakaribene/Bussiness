import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Settings as SettingsIcon, Save, Store, 
  Globe, Mail, MapPin, Phone, 
  DollarSign, Percent, CheckCircle2, AlertCircle
} from 'lucide-react';

const Settings = () => {
  const [formData, setFormData] = useState({
    storeName: '',
    currency: 'USD',
    taxRate: 0,
    contactNumber: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/settings', {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setFormData(data);
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      await axios.put('http://localhost:5000/api/settings', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setMessage({ type: 'success', text: 'Settings updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update settings.' });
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
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex items-center space-x-4 bg-slate-950/20 p-8 rounded-[40px] border border-white/[0.02]">
        <div className="p-4 bg-indigo-600/10 rounded-3xl border border-indigo-500/20 text-indigo-400">
          <SettingsIcon size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">System Configuration</h1>
          <p className="text-slate-500 text-sm font-medium">Global parameters for business profile, financial defaults, and contact identity.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Alerts */}
        {message.text && (
          <div className={`p-4 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300 ${
            message.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
          }`}>
            {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-bold">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Store Identity */}
          <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 space-y-6">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Store size={16} /> Asset Identity
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Legal Entity Name</label>
                <input 
                  type="text" 
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner"
                  placeholder="e.g. Bussenis Clothing Co."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Currency</label>
                  <div className="relative">
                    <DollarSign size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input 
                      type="text" 
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 pl-10 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Tax Rate (%)</label>
                  <div className="relative">
                    <Percent size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input 
                      type="number" 
                      value={formData.taxRate}
                      onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 pl-10 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Logistics & Contact */}
          <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 space-y-6">
            <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Globe size={16} /> Contact Matrix
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Official Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 pl-10 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Phone Outflow</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    type="text" 
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 pl-10 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Physical Locality */}
        <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 space-y-6">
          <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <MapPin size={16} /> Physical Locality
          </h3>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter ml-1">Warehouse / Store Address</label>
            <textarea 
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-6 text-white font-bold outline-none focus:border-indigo-500 transition-all shadow-inner min-h-[120px]"
            ></textarea>
          </div>
        </div>

        {/* Submission Tray */}
        <div className="sticky bottom-10 z-30">
          <div className="bg-indigo-600/10 backdrop-blur-3xl border border-indigo-500/20 rounded-[30px] p-6 shadow-2xl flex justify-between items-center ring-1 ring-white/5">
            <div className="flex items-center gap-3 ml-4">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Master Database Sync Ready</p>
            </div>
            <button 
              type="submit" 
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-500 px-12 py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-xl shadow-indigo-500/20 transition-all flex items-center space-x-3 active:scale-95 disabled:opacity-50"
            >
              {saving ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <>
                <Save size={18} />
                <span>Commit Configurations</span>
              </>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
