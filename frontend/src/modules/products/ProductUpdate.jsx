import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Package, ArrowLeft, CheckCircle2, AlertCircle, 
  DollarSign, Tag, Image as ImageIcon, Save,
  Database
} from 'lucide-react';

const ProductUpdate = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    image: '',
    price: '',
    loyaltyPoints: 0,
    discount: 0,
    expireOption: false,
    category: 'General'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setFormData(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Could not load product data.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, currentUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await axios.put(`http://localhost:5000/api/products/${id}`, formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate(`/products/view/${id}`), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating product');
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between font-sans">
        <div className="flex items-center space-x-4">
          <Link to={`/products/view/${id}`} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Refine Catalog Data</h1>
            <p className="text-slate-400 font-medium">Update SKU identifiers, pricing, and promotional attributes for <span className="text-indigo-400">#{formData.sku}</span>.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Update Form */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">Changes Synced!</h2>
              <p className="text-slate-400 font-medium max-w-xs mx-auto">Database record has been updated successfully.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-3 rounded-xl text-sm mb-6 font-bold">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Modify SKU / Barcode</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Tag size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white font-mono outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Product Title</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Package size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white font-bold outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Asset Link (URL)</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <ImageIcon size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white text-xs outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Base Valuation ($)</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <DollarSign size={18} />
                    </div>
                    <input 
                      type="number" 
                      name="price"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white font-black text-xl outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Active Discount Offset ($)</label>
                  <input 
                    type="number" 
                    name="discount"
                    step="0.01"
                    value={formData.discount}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-xl py-3 px-4 text-rose-400 font-bold outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Reward Points</label>
                  <input 
                    type="number" 
                    name="loyaltyPoints"
                    value={formData.loyaltyPoints}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-white outline-none transition-all font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-800 flex justify-end space-x-4">
              <Link to={`/products/view/${id}`} className="px-8 py-3 text-slate-400 font-bold hover:text-white transition-colors">Cancel</Link>
              <button 
                type="submit" 
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-10 rounded-xl shadow-xl shadow-indigo-500/20 active:scale-95 transition-all flex items-center space-x-2"
              >
                {saving ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} />
                  <span>Update SKU Record</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Preview Logic */}
        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center">
                <Database size={20} className="mr-3 text-indigo-400" />
                Live Preview
              </h3>
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
                <div className="aspect-video bg-slate-900">
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700">
                       <Package size={32} />
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">#{formData.sku || 'UNSET'}</p>
                  <h4 className="text-white font-bold truncate">{formData.name || 'Untitled Item'}</h4>
                  <div className="flex justify-between items-center pt-2">
                     <p className="text-xl font-black text-white">${(formData.price - formData.discount).toFixed(2)}</p>
                     {formData.discount > 0 && <p className="text-xs text-rose-500 font-bold line-through">${parseFloat(formData.price).toFixed(2)}</p>}
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductUpdate;
