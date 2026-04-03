import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, Edit3, Trash2, Package, Tag, 
  DollarSign, Calendar, ShieldCheck, ShoppingCart,
  BarChart3, Info, BadgeCheck, AlertCircle
} from 'lucide-react';

const ProductView = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, currentUser]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      navigate('/products');
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  if (!product) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500">
      <AlertCircle size={48} className="mb-4 text-rose-500/50" />
      <h2 className="text-xl font-bold text-white">Product Not Found</h2>
      <Link to="/products" className="text-indigo-400 hover:text-indigo-300 mt-2 flex items-center">
        <ArrowLeft size={16} className="mr-2" />
        Back to Catalog
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header with Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <Link to="/products" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <h1 className="text-3xl font-bold text-white">{product.name}</h1>
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-black rounded-lg border border-indigo-500/20 uppercase tracking-widest">
                {product.category || 'General'}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium flex items-center">
              <Tag size={14} className="mr-2" />
              SKU: <span className="font-mono text-indigo-400 ml-1">{product.sku}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Link 
            to={`/products/update/${product._id}`}
            className="flex-1 md:flex-none px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-bold hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-2 shadow-lg"
          >
            <Edit3 size={18} />
            <span>Modify</span>
          </Link>
          <button 
            onClick={handleDelete}
            className="flex-1 md:flex-none px-6 py-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-500 font-bold hover:bg-rose-500/20 transition-all flex items-center justify-center space-x-2 shadow-lg"
          >
            <Trash2 size={18} />
            <span>Archive</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Product Info Cards */}
        <div className="lg:col-span-2 space-y-8">
          {/* visual Asset Block */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative group h-[400px]">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            ) : (
              <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center text-slate-700">
                <Package size={64} className="mb-4 opacity-50" />
                <p className="font-bold text-lg uppercase tracking-widest">No Asset Loaded</p>
              </div>
            )}
            <div className="absolute top-6 left-6 flex space-x-2">
              <div className="bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 flex items-center text-emerald-400">
                <ShieldCheck size={16} className="mr-2" />
                <span className="text-[10px] font-black uppercase tracking-widest">Verified SKU</span>
              </div>
            </div>
          </div>

          {/* Pricing & Rewards Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden group">
               <DollarSign size={80} className="absolute -right-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700" />
               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                 <DollarSign size={20} className="mr-3 text-indigo-400" />
                 Price Breakdown
               </h3>
               <div className="space-y-4">
                 <div className="flex justify-between items-center text-slate-400">
                   <span className="text-xs font-bold uppercase tracking-widest">Base Value</span>
                   <span className="text-lg font-mono text-white">${product.price.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center text-rose-400">
                   <span className="text-xs font-bold uppercase tracking-widest">Active Discount</span>
                   <span className="text-lg font-mono">-${product.discount.toFixed(2)}</span>
                 </div>
                 <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-center">
                   <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Net Sales Price</span>
                   <span className="text-3xl font-black text-white">${(product.price - product.discount).toFixed(2)}</span>
                 </div>
               </div>
            </div>

            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-8 relative overflow-hidden group">
               <BadgeCheck size={80} className="absolute -right-6 -bottom-6 text-indigo-500/10 group-hover:scale-125 transition-transform duration-700" />
               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                 <ShoppingCart size={20} className="mr-3 text-indigo-400" />
                 Client Incentives
               </h3>
               <div className="space-y-6">
                 <div>
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Loyalty Points</p>
                   <div className="flex items-end space-x-2">
                     <span className="text-4xl font-black text-white">{product.loyaltyPoints}</span>
                     <span className="text-xs font-bold text-indigo-400 uppercase mb-1">XP / UNIT</span>
                   </div>
                 </div>
                 <div className="p-4 bg-slate-950/50 rounded-xl border border-indigo-500/10">
                   <p className="text-[10px] text-indigo-300/80 leading-relaxed font-medium">
                     Selling 10 units of this item will generate {product.loyaltyPoints * 10} reward points for the registered customer.
                   </p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Info size={20} className="mr-3 text-indigo-400" />
              Meta Data
            </h3>
            <div className="space-y-4">

              <div className="flex items-center space-x-4 px-2">
                <Calendar size={18} className="text-slate-600" />
                <div className="flex-1">
                  <p className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Registered At</p>
                  <p className="text-sm font-bold text-slate-300">{new Date(product.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 px-2">
                <BarChart3 size={18} className="text-slate-600" />
                <div className="flex-1">
                  <p className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Last Performance Sync</p>
                  <p className="text-sm font-bold text-slate-300">{new Date(product.updatedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-sm font-bold text-white mb-4">Functional Links</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-slate-900 shadow-inner group transition-all">
                <p className="text-xs font-bold text-slate-500 group-hover:text-indigo-400 transition-colors uppercase tracking-widest">Check Inventory</p>
                <p className="text-[10px] text-slate-600 mt-0.5">View real-time stock levels for this SKU.</p>
              </button>
              <button className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-slate-900 shadow-inner group transition-all">
                <p className="text-xs font-bold text-slate-500 group-hover:text-indigo-400 transition-colors uppercase tracking-widest">Transaction History</p>
                <p className="text-[10px] text-slate-600 mt-0.5">Summary of all sales featuring this product.</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
