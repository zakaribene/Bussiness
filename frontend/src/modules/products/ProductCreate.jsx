import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Package, ArrowLeft, CheckCircle2, AlertCircle, 
  DollarSign, Tag, Calendar, Image as ImageIcon,
  HelpCircle, Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCreate = () => {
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    const fetchNextSku = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products/next-sku', {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setFormData(prev => ({ ...prev, sku: data.nextSku }));
      } catch (err) {
        console.error('Error fetching next SKU:', err);
      }
    };
    fetchNextSku();
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/products', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/products'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/products" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Build New Collection Item</h1>
            <p className="text-slate-400 font-medium">Add products to your catalog with dynamic pricing and rewards.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Details Form */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-indigo-500/20 border border-indigo-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">Product Catalogued!</h2>
              <p className="text-slate-400 font-medium max-w-xs mx-auto">The item has been successfully added to your active collection.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-3 rounded-xl text-sm mb-6">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Product Info */}
              <div className="space-y-6">
                 <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Primary SKU / Barcode</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Tag size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      placeholder="e.g. BLU-JEAN-01"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-700 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Name / Label</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                      <Package size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Slim Fit Denim"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-700 outline-none transition-all font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Sales Category</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-white outline-none transition-all cursor-pointer"
                  >
                    <option value="General">General</option>
                    <option value="T-Shirts">T-Shirts</option>
                    <option value="Jeans">Jeans</option>
                    <option value="Dresses">Dresses</option>
                    <option value="Shoes">Shoes</option>
                  </select>
                </div>
              </div>

              {/* Pricing Blocks */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Listing Price ($)</label>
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
                      placeholder="0.00"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-700 outline-none transition-all font-bold text-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Loyalty Points Per Sale</label>
                  <input 
                    type="number" 
                    name="loyaltyPoints"
                    value={formData.loyaltyPoints}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-white outline-none transition-all"
                  />
                  <p className="text-[10px] text-slate-600 italic">Customers earn these points on every purchase of this item.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Promotional Discount ($)</label>
                  <input 
                    type="number" 
                    name="discount"
                    step="0.01"
                    value={formData.discount}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-white outline-none transition-all placeholder:text-rose-900/50"
                  />
                </div>
              </div>
            </div>


            <div className="pt-6 flex justify-end space-x-4">
              <Link to="/products" className="px-8 py-3 text-slate-400 font-bold hover:text-white transition-colors">
                Discard Changes
              </Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-10 rounded-xl shadow-xl shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : <>
                  <Plus size={18} />
                  <span>Catalogue Item</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Assets & Previews */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              <ImageIcon size={20} className="mr-3 text-indigo-400" />
              Visual Asset
            </h3>
            <div className="aspect-square bg-slate-950 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center p-6 group cursor-pointer hover:border-indigo-500/50 transition-all">
              {formData.image ? (
                 <img src={formData.image} alt="Preview" className="w-full h-full object-cover rounded-xl" />
              ) : (
                <>
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-slate-600 group-hover:text-indigo-400 transition-colors mb-4">
                    <Plus size={32} />
                  </div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Item Image URL</p>
                  <p className="text-[10px] text-slate-600 mt-2 px-4 leading-relaxed">System only supports hot-linked images currently. Local upload requires cloud storage config.</p>
                </>
              )}
            </div>
            <input 
              type="text" 
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-xs text-white placeholder:text-slate-700 outline-none transition-all"
            />
          </div>

          <div className="bg-gradient-to-tr from-indigo-600/10 to-indigo-600/0 border border-indigo-500/20 rounded-3xl p-8 relative group overflow-hidden">
             <HelpCircle size={64} className="absolute -left-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700" />
             <h3 className="text-lg font-bold text-white mb-4">Pro Tips</h3>
             <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></span>
                <span>Use descriptive SKU codes like <strong>BLU-J-SM</strong> for better tracking.</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></span>
                <span>Loyalty points are excellent for building customer retention.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCreate;
