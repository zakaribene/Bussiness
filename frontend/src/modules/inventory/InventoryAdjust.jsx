import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, RefreshCw, AlertTriangle, 
  Settings2, CheckCircle2, Package, Calculator,
  History, Info
} from 'lucide-react';

const InventoryAdjust = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    availableQuantity: 0,
    reserved: 0,
    sold: 0,
    stockValue: 0
  });
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInventoryData = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/inventory`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        const currentItem = data.find(i => i._id === id);
        if (currentItem) {
          setFormData({
            availableQuantity: currentItem.availableQuantity,
            reserved: currentItem.reserved || 0,
            sold: currentItem.sold || 0,
            stockValue: currentItem.stockValue || 0
          });
          setProductData(currentItem.product);
        }
      } catch (err) {
        console.error('Error fetching inventory item:', err);
        setError('Could not load inventory record.');
      } finally {
        setLoading(false);
      }
    };
    fetchInventoryData();
  }, [id, currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: parseFloat(value) || 0 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await axios.put(`http://localhost:5000/api/inventory/${id}/adjust`, formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/inventory'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error adjusting inventory');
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
        <Link to="/inventory" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Manual Stock Correction</h1>
          <p className="text-slate-500 text-sm font-medium">Reconcile physical stock counts with system ledger records for <span className="text-indigo-400">#{productData?.sku || 'SKU'}</span>.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Adjustment form Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">Reconciliation Complete!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">Physical stock adjustment has been recorded and valuation updated.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="flex items-center space-x-3 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-5 py-4 rounded-2xl text-sm font-bold">
                <AlertTriangle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Unit Controls */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Available Units (PHYSICAL COUNT)</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Package size={22} />
                    </div>
                    <input 
                      type="number" 
                      name="availableQuantity"
                      value={formData.availableQuantity}
                      onChange={handleChange}
                      placeholder="0"
                      className="w-full bg-slate-950 border-2 border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-black text-2xl outline-none transition-all shadow-inner"
                    />
                  </div>
                  <p className="text-[10px] text-slate-600 italic px-1 leading-relaxed">Adjust this following a manual inventory audit or to account for unrecorded returns/damages.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Reserved Stock Units</label>
                  <input 
                    type="number" 
                    name="reserved"
                    value={formData.reserved}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-sm text-indigo-400 font-bold outline-none transition-all"
                  />
                </div>
              </div>

              {/* performance Controls */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Total Ledger Stock Value ($)</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Calculator size={22} />
                    </div>
                    <input 
                      type="number" 
                      name="stockValue"
                      step="0.01"
                      value={formData.stockValue}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border-2 border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white font-black text-2xl outline-none transition-all shadow-inner"
                    />
                  </div>
                   <p className="text-[10px] text-slate-600 italic px-1 leading-relaxed">Updating valuation manually should only occur during major audit period corrections.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Lifetime Sold Counter</label>
                  <input 
                    type="number" 
                    name="sold"
                    value={formData.sold}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-sm text-white font-bold outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/inventory" className="text-slate-500 font-bold hover:text-white transition-colors text-sm underline-offset-4 hover:underline">Discard Audit</Link>
              <button 
                type="submit" 
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-3 uppercase tracking-widest text-xs"
              >
                {saving ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <RefreshCw size={18} className="border-none" />
                  <span>Sync Ledger</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative group overflow-hidden">
             <Settings2 size={64} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-bold text-white flex items-center">
               <Info size={18} className="mr-3 text-indigo-400" />
               Audit Guidelines
             </h3>
             <ul className="space-y-4 text-slate-500 text-[11px] font-medium leading-relaxed">
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Always perform a physical count before adjusting available units.</span>
               </li>
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Stock value adjustments directly affect company asset reports.</span>
               </li>
               <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></div>
                  <span>Reserved units represent held items that are not yet sold.</span>
               </li>
             </ul>
          </div>

          <div className="bg-gradient-to-tr from-indigo-500/10 to-transparent border border-indigo-500/20 rounded-3xl p-8">
             <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center">
               <History size={16} className="mr-2 text-indigo-400" /> System Trace
             </h3>
             <p className="text-xs text-slate-500 leading-relaxed font-semibold italic">
               Manual adjustments are logged with your user signature. Ensure you have proper authorization for this reconciliation.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryAdjust;
