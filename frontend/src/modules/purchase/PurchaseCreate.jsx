import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Trash2, ShoppingCart, ArrowLeft, 
  CheckCircle2, AlertCircle, User, CreditCard, 
  Calendar, Package, DollarSign, ListPlus, Save, Hash
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PurchaseCreate = () => {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([{ product: '', quantity: 1, costPrice: 0, expireDate: '' }]);
  const [supplier, setSupplier] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [referenceNo, setReferenceNo] = useState('');
  const [status, setStatus] = useState('Received');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products', {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };
    fetchProducts();
  }, [currentUser]);

  const handleAddItem = () => {
    setItems([...items, { product: '', quantity: 1, costPrice: 0, expireDate: '' }]);
  };

  const handleRemoveItem = (index) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const calculateTotal = () => {
    return items.reduce((acc, item) => acc + (parseFloat(item.costPrice || 0) * parseInt(item.quantity || 0)), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.some(item => !item.product)) return setError('Please select a product for all items.');
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/purchase', {
        items, supplier, paymentMethod, referenceNo, status
      }, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/purchase'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error recording purchase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/purchase" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Record Procurement Batch</h1>
            <p className="text-slate-400 font-medium">Log new inventory arrival from suppliers and update stock levels automagically.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 relative">
        {success && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 rounded-3xl animate-in zoom-in duration-300">
            <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
              <CheckCircle2 size={56} />
            </div>
            <h2 className="text-3xl font-black text-white mb-3">Manifest Logged!</h2>
            <p className="text-slate-400 max-w-xs text-center font-medium">Procurement batch has been registered and inventory synchronized.</p>
          </div>
        )}

        {/* Supplier & Header Metadata */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Supplier Entity</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <User size={16} />
                </div>
                <input 
                  type="text" 
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  placeholder="e.g. Acme Apparel Corp"
                  required
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-700 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Batch Ref / Invoice #</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors">
                  <Hash size={16} />
                </div>
                <input 
                  type="text" 
                  value={referenceNo}
                  onChange={(e) => setReferenceNo(e.target.value)}
                  placeholder="e.g. INV-10293"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-700 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Payment Channel</label>
              <select 
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all cursor-pointer appearance-none"
              >
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit">Credit/Debt</option>
                <option value="EVC">EVC Plus</option>
                <option value="eDahab">eDahab</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Acquisition Status</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all cursor-pointer appearance-none"
              >
                <option value="Received">Received & Synced</option>
                <option value="Pending">Pending Delivery</option>
                <option value="Ordered">Just Ordered</option>
              </select>
            </div>
          </div>
        </div>

        {/* Multi-Item Selection Grid */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-6">
             <h3 className="text-lg font-bold text-white flex items-center">
               <Package size={20} className="mr-3 text-indigo-400" />
               SKU Manifest Details
             </h3>
             <button 
              type="button"
              onClick={handleAddItem}
              className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-700 hover:border-indigo-500 transition-all active:scale-95 flex items-center"
             >
               <ListPlus size={14} className="mr-2" /> Add Next Item
             </button>
          </div>

          <div className="space-y-4">
            {items.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end bg-slate-950/30 p-4 rounded-2xl border border-slate-800 group relative">
                <div className="md:col-span-2 space-y-2">
                   <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest pl-1 group-hover:text-indigo-400 transition-colors">Select Ledger Item</label>
                   <select 
                    value={item.product}
                    onChange={(e) => handleItemChange(index, 'product', e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-4 text-xs text-white outline-none transition-all appearance-none"
                   >
                     <option value="">-- Choose Product --</option>
                     {products.map(p => (
                       <option key={p._id} value={p._id}>{p.name} ({p.sku})</option>
                     ))}
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest pl-1">Units (QTY)</label>
                   <input 
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                    min="1"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-4 text-xs text-white outline-none transition-all"
                   />
                </div>

                <div className="space-y-2 relative">
                   <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest pl-1">Raw Cost ($)</label>
                   <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                      <DollarSign size={14} />
                    </div>
                    <input 
                      type="number"
                      step="0.01"
                      value={item.costPrice}
                      onChange={(e) => handleItemChange(index, 'costPrice', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-8 pr-4 text-xs text-white shadow-inner outline-none transition-all"
                    />
                   </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button 
                    type="button" 
                    onClick={() => handleRemoveItem(index)}
                    className="p-2.5 rounded-xl bg-rose-500/5 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary & Footer Action */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex items-center justify-between group shadow-xl">
           <div className="flex items-center space-x-6">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-all duration-500">
                <ShoppingCart size={32} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Acquisition Value</p>
                <p className="text-4xl font-black text-white leading-none">${calculateTotal().toFixed(2)}</p>
                <p className="text-[10px] text-emerald-400 mt-2 flex items-center font-bold">
                  <CheckCircle2 size={12} className="mr-1" /> Ready for Stock Synchronization
                </p>
              </div>
           </div>

           <div className="flex space-x-4">
              <Link to="/purchase" className="px-8 py-3 text-slate-400 font-bold hover:text-white transition-colors">Discard Manifest</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 px-10 py-4 rounded-xl text-white font-bold shadow-xl shadow-indigo-500/20 transition-all active:scale-95 disabled:opacity-50 flex items-center space-x-3"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none"/>
                  <span className="text-lg">Commit to Inventory</span>
                </>}
              </button>
           </div>
        </div>
      </form>
    </div>
  );
};

export default PurchaseCreate;
