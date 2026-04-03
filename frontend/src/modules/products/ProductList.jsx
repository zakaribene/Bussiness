import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, Package, Edit3, Trash2, 
  ExternalLink, DollarSign, Tag, Calendar, 
  AlertTriangle, Filter, MoreHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Product Catalog</h1>
          <p className="text-slate-400">Manage your collection, prices, and stock attributes across all categories.</p>
        </div>
        <Link 
          to="/products/create"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>New Product</span>
        </Link>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
              <Package size={20} />
            </div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-black">+4.5%</span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total SKU</p>
            <p className="text-2xl font-black text-white">{products.length}</p>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
              <DollarSign size={20} />
            </div>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-black">ACTIVE</span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Avg Price</p>
            <p className="text-2xl font-black text-white">
              ${products.length > 0 ? (products.reduce((acc, p) => acc + p.price, 0) / products.length).toFixed(2) : '0.00'}
            </p>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400">
              <Tag size={20} />
            </div>
            <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-black">LOYALTY</span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rewards Items</p>
            <p className="text-2xl font-black text-white">{products.filter(p => p.loyaltyPoints > 0).length}</p>
          </div>
        </div>
      </div>

      {/* Main Table Content */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Find product by name or SKU..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 outline-none w-80 transition-all focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>
            <button className="text-slate-400 hover:text-white text-xs font-bold flex items-center px-4 py-2 rounded-lg bg-slate-800/10 hover:bg-slate-800 transition-all border border-slate-800">
              <Filter size={14} className="mr-2" />
              Advanced Filters
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/20">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Item Description</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Category</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">SKU</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Price</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Discount</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 mb-4 opacity-50">
                        <Package size={32} />
                      </div>
                      <p className="text-slate-400 font-bold">No products found</p>
                      <p className="text-slate-600 text-sm mt-1">Start by adding your first product to the catalog.</p>
                    </div>
                  </td>
                </tr>
              ) : products.map((product) => (
                <tr key={product._id} className="hover:bg-indigo-600/[0.02] transition-all group">
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden border border-slate-700 group-hover:border-indigo-500 transition-colors flex items-center justify-center">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <Package size={20} className="text-slate-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{product.name}</p>
                        <p className="text-[10px] text-slate-500 flex items-center mt-1 uppercase font-black tracking-widest">
                          Added {new Date(product.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="px-2.5 py-1 bg-slate-950 text-slate-400 text-[10px] font-black rounded-lg border border-slate-800 uppercase tracking-wider">
                      {product.category || 'General'}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <p className="font-mono text-xs text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded inline-block border border-indigo-500/10">
                      {product.sku}
                    </p>
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-white text-sm">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-rose-400 text-sm">
                    {product.discount > 0 ? `-$${product.discount.toFixed(2)}` : '—'}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end space-x-2">
                       <Link 
                        to={`/products/view/${product._id}`}
                        className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white transition-all shadow-sm border border-slate-700"
                        title="View Details"
                      >
                        <ExternalLink size={16} />
                      </Link>
                      <button 
                        onClick={() => deleteProduct(product._id)}
                        className="p-2 rounded-lg bg-rose-500/5 hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 transition-all shadow-sm border border-rose-500/10"
                        title="Delete Product"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
