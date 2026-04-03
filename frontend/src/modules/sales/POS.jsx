import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, ShoppingCart, User, Plus, Trash2, 
  CreditCard, Banknote, Smartphone, Receipt,
  CheckCircle2, AlertCircle, X, ChevronRight, 
  Minus, Tag, Package, Calculator, Info, Printer
} from 'lucide-react';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [paymentEntries, setPaymentEntries] = useState([{ method: 'Cash', amount: 0 }]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [lastInvoice, setLastInvoice] = useState(null);

  const { user: currentUser } = useAuth();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, custRes, payRes] = await Promise.all([
          axios.get('http://localhost:5000/api/products', { headers: { Authorization: `Bearer ${currentUser.token}` } }),
          axios.get('http://localhost:5000/api/customers', { headers: { Authorization: `Bearer ${currentUser.token}` } }),
          axios.get('http://localhost:5000/api/payment-methods', { headers: { Authorization: `Bearer ${currentUser.token}` } })
        ]);
        setProducts(prodRes.data);
        setCustomers(custRes.data);
        setPaymentMethods(payRes.data);
      } catch (err) {
        console.error('Error fetching POS data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.product === product._id);
    if (existing) {
      setCart(cart.map(item => 
        item.product === product._id ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * (product.price - (product.discount || 0)) } : item
      ));
    } else {
      setCart([...cart, {
        product: product._id,
        name: product.name,
        sku: product.sku,
        price: product.price,
        discount: product.discount || 0,
        quantity: 1,
        subtotal: product.price - (product.discount || 0)
      }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.product !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.product === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty, subtotal: newQty * (item.price - item.discount) };
      }
      return item;
    }));
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.subtotal, 0);
  const totalPaid = paymentEntries.reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
  const changeAmount = Math.max(0, totalPaid - totalAmount);
  const remainingBalance = Math.max(0, totalAmount - totalPaid);

  // Multi-payment management
  const addPaymentEntry = () => {
    setPaymentEntries([...paymentEntries, { method: paymentMethods[0]?.name || 'Cash', amount: 0 }]);
  };

  const removePaymentEntry = (index) => {
    if (paymentEntries.length === 1) return;
    setPaymentEntries(paymentEntries.filter((_, i) => i !== index));
  };

  const updatePaymentEntry = (index, field, value) => {
    const updated = [...paymentEntries];
    updated[index][field] = field === 'amount' ? (parseFloat(value) || 0) : value;
    setPaymentEntries(updated);
  };

  // Thermal receipt printing
  const printThermalReceipt = (saleData) => {
    const receiptWindow = window.open('', '_blank', 'width=300,height=600');
    if (!receiptWindow) return;

    const itemRows = (saleData.items || cart).map(item => 
      `<tr>
        <td style="text-align:left;padding:2px 0;font-size:11px;">${item.name || item.product?.name || 'Item'}</td>
        <td style="text-align:center;font-size:11px;">${item.quantity}</td>
        <td style="text-align:right;font-size:11px;">$${(item.subtotal || 0).toFixed(2)}</td>
      </tr>`
    ).join('');

    const paymentRows = (saleData.paymentDetails || paymentEntries).map(p => 
      `<div style="display:flex;justify-content:space-between;font-size:11px;padding:1px 0;">
        <span>${p.method}</span>
        <span>$${(p.amount || 0).toFixed(2)}</span>
      </div>`
    ).join('');

    receiptWindow.document.write(`
      <html>
      <head><title>Receipt</title></head>
      <body style="font-family:'Courier New',monospace;width:280px;margin:0 auto;padding:10px;">
        <div style="text-align:center;border-bottom:2px dashed #000;padding-bottom:8px;margin-bottom:8px;">
          <h2 style="margin:0;font-size:18px;">BUSSENIS</h2>
          <p style="margin:2px 0;font-size:10px;">Business Management System</p>
          <p style="margin:2px 0;font-size:10px;">${new Date().toLocaleString()}</p>
        </div>
        <div style="border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <p style="font-size:11px;margin:2px 0;"><strong>Invoice:</strong> #${saleData.invoiceNumber || 'N/A'}</p>
          <p style="font-size:11px;margin:2px 0;"><strong>Customer:</strong> ${saleData.customer?.name || 'Walk-in Guest'}</p>
        </div>
        <table style="width:100%;border-collapse:collapse;border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <thead><tr style="border-bottom:1px solid #000;">
            <th style="text-align:left;font-size:10px;padding:3px 0;">Item</th>
            <th style="text-align:center;font-size:10px;">Qty</th>
            <th style="text-align:right;font-size:10px;">Total</th>
          </tr></thead>
          <tbody>${itemRows}</tbody>
        </table>
        <div style="border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <div style="display:flex;justify-content:space-between;font-weight:bold;font-size:14px;padding:4px 0;">
            <span>TOTAL</span>
            <span>$${(saleData.totalAmount || totalAmount).toFixed(2)}</span>
          </div>
        </div>
        <div style="border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <p style="font-size:10px;font-weight:bold;margin:3px 0;">PAYMENTS:</p>
          ${paymentRows}
          <div style="display:flex;justify-content:space-between;font-size:11px;padding:2px 0;font-weight:bold;">
            <span>Change</span>
            <span>$${(saleData.changeAmount || changeAmount).toFixed(2)}</span>
          </div>
          ${(saleData.paymentStatus || '') === 'Debt' || (saleData.paymentStatus || '') === 'Partial' ? 
            `<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0;font-weight:bold;color:red;">
              <span>BALANCE DUE</span>
              <span>$${((saleData.totalAmount || totalAmount) - (saleData.paidAmount || totalPaid)).toFixed(2)}</span>
            </div>` : ''}
        </div>
        <div style="text-align:center;padding-top:8px;">
          <p style="font-size:10px;margin:2px 0;">Status: <strong>${saleData.paymentStatus || 'Paid'}</strong></p>
          <p style="font-size:10px;margin:8px 0;">Thank you for your business!</p>
          <p style="font-size:9px;color:#888;">Powered by Bussenis</p>
        </div>
        <script>window.onload=function(){window.print();}</script>
      </body></html>
    `);
    receiptWindow.document.close();
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setSaving(true);
    setError('');

    // Build payment details from multi-payment entries (only non-zero)
    const validPayments = paymentEntries.filter(e => e.amount > 0);
    if (validPayments.length === 0 && totalPaid <= 0 && !selectedCustomerId) {
      setError('Please enter payment amount or select a customer for debt.');
      setSaving(false);
      return;
    }

    const paymentStatus = totalPaid >= totalAmount ? 'Paid' : (totalPaid > 0 ? 'Partial' : 'Debt');

    const saleData = {
      items: cart,
      customerId: selectedCustomerId || null,
      paymentDetails: validPayments.length > 0 ? validPayments : [{ method: 'Cash', amount: 0 }],
      paidAmount: totalPaid,
      changeAmount,
      paymentStatus
    };

    try {
      const { data } = await axios.post('http://localhost:5000/api/sales', saleData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setLastInvoice(data);
      setSuccess(true);
      
      // Auto-trigger thermal print
      printThermalReceipt({
        ...data,
        items: cart,
        paymentDetails: validPayments.length > 0 ? validPayments : [{ method: 'Cash', amount: 0 }],
        totalAmount,
        paidAmount: totalPaid,
        changeAmount,
        paymentStatus
      });

      setCart([]);
      setPaymentEntries([{ method: paymentMethods[0]?.name || 'Cash', amount: 0 }]);
      setSelectedCustomerId('');
    } catch (err) {
      setError(err.response?.data?.message || 'Transaction Failed');
    } finally {
      setSaving(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.sku || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-500 overflow-hidden">
      
      {/* Left: Product Selection */}
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center gap-4">
           <div className="relative flex-1 group">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
             <input 
               ref={searchInputRef}
               type="text" 
               placeholder="Scan Barcode or Search SKU / Product Name..." 
               className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-slate-700 outline-none transition-all"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
            {filteredProducts.map(product => (
              <button 
                key={product._id}
                onClick={() => addToCart(product)}
                className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl text-left hover:border-indigo-500 hover:bg-indigo-600/5 transition-all group active:scale-95 flex flex-col h-full"
              >
                <div className="aspect-square bg-slate-950 rounded-xl mb-4 overflow-hidden border border-slate-800 group-hover:border-indigo-500/30 transition-colors">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700">
                      <Package size={32} />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{product.sku}</p>
                  <h3 className="text-sm font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
                </div>
                <div className="flex justify-between items-end">
                   <p className="text-xl font-black text-white">${(product.price - (product.discount || 0)).toFixed(2)}</p>
                   {(product.discount || 0) > 0 && (
                     <p className="text-[10px] text-rose-500 line-through mb-1">${product.price.toFixed(2)}</p>
                   )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Checkout Sidebar */}
      <div className="w-full md:w-[420px] flex flex-col gap-6 overflow-hidden">
        <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-6 flex-1 flex flex-col shadow-2xl relative overflow-hidden">
          
          <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
            <h2 className="text-xl font-black text-white flex items-center">
              <ShoppingCart size={24} className="mr-3 text-indigo-400" />
              Checkout Cart
            </h2>
            <span className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-black">
              {cart.length} ITEMS
            </span>
          </div>

          {/* Cart Scrolling Section */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3 mb-4" style={{maxHeight: '200px'}}>
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-700 opacity-50 py-8">
                <ShoppingCart size={48} className="mb-4" />
                <p className="font-bold uppercase tracking-widest text-xs">Cart is Empty</p>
              </div>
            ) : cart.map(item => (
              <div key={item.product} className="bg-slate-950/50 border border-slate-800/50 p-3 rounded-2xl flex items-center gap-3 group">
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono text-slate-500">#{item.sku}</span>
                    <span className="text-[10px] font-black text-indigo-400">${item.price - item.discount} × {item.quantity}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-slate-900 rounded-lg p-1">
                   <button onClick={() => updateQuantity(item.product, -1)} className="p-1 text-slate-500 hover:text-white transition-colors"><Minus size={14} /></button>
                   <span className="text-xs font-black text-white w-4 text-center">{item.quantity}</span>
                   <button onClick={() => updateQuantity(item.product, 1)} className="p-1 text-slate-500 hover:text-white transition-colors"><Plus size={14} /></button>
                </div>
                <button onClick={() => removeFromCart(item.product)} className="text-slate-600 hover:text-rose-500 transition-colors p-2"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>

          {/* Checkout Calculations */}
          <div className="space-y-4 pt-4 border-t border-slate-800 overflow-y-auto" style={{maxHeight: '400px'}}>
            {/* Customer Selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest pl-1">Select Customer</label>
              <select 
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-white outline-none cursor-pointer"
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
              >
                <option value="">Guest Walk-in</option>
                {customers.map(c => (
                  <option key={c._id} value={c._id}>{c.name} {c.totalDebt > 0 ? `(Debt: $${c.totalDebt})` : ''}</option>
                ))}
              </select>
            </div>

            {/* Multi-Payment Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest pl-1">Payment Methods</label>
                <button 
                  type="button"
                  onClick={addPaymentEntry}
                  className="text-[9px] font-black text-indigo-400 uppercase tracking-widest hover:text-white transition-colors flex items-center bg-indigo-500/10 px-2 py-1 rounded-lg border border-indigo-500/20"
                >
                  <Plus size={10} className="mr-1" /> Add Method
                </button>
              </div>
              
              {paymentEntries.map((entry, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <select 
                    className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-white outline-none cursor-pointer"
                    value={entry.method}
                    onChange={(e) => updatePaymentEntry(idx, 'method', e.target.value)}
                  >
                    {paymentMethods.map(pm => (
                      <option key={pm._id} value={pm.name}>{pm.name}</option>
                    ))}
                    {paymentMethods.length === 0 && <option value="Cash">Cash</option>}
                  </select>
                  <div className="relative flex-1">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                      <Banknote size={14} />
                    </div>
                    <input 
                      type="number" 
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 pl-9 pr-3 text-white font-black text-sm outline-none transition-all"
                      placeholder="0.00"
                      value={entry.amount || ''}
                      onChange={(e) => updatePaymentEntry(idx, 'amount', e.target.value)}
                    />
                  </div>
                  {paymentEntries.length > 1 && (
                    <button onClick={() => removePaymentEntry(idx)} className="p-2 text-slate-600 hover:text-rose-500 transition-colors">
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="space-y-2 bg-indigo-600/10 p-4 rounded-2xl border border-indigo-500/20">
               <div className="flex justify-between items-center">
                 <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Total Payable</p>
                 <p className="text-2xl font-black text-white">${totalAmount.toFixed(2)}</p>
               </div>
               <div className="flex justify-between items-center">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Paid</p>
                 <p className="text-lg font-black text-emerald-400">${totalPaid.toFixed(2)}</p>
               </div>
               {changeAmount > 0 && (
                 <div className="flex justify-between items-center">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Change</p>
                   <p className="text-sm font-black text-emerald-400">${changeAmount.toFixed(2)}</p>
                 </div>
               )}
               {remainingBalance > 0 && (
                 <div className="flex justify-between items-center border-t border-rose-500/20 pt-2">
                   <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Balance Due (Debt)</p>
                   <p className="text-lg font-black text-rose-400">${remainingBalance.toFixed(2)}</p>
                 </div>
               )}
            </div>

            <button 
              onClick={handleCheckout}
              disabled={saving || cart.length === 0}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-xs"
            >
              {saving ? <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : (
                <>
                  <Receipt size={18} />
                  {totalPaid >= totalAmount ? 'Complete & Print' : totalPaid > 0 ? 'Partial Payment' : 'Record as Debt'}
                </>
              )}
            </button>
          </div>

          {/* Success Overlay */}
          {success && lastInvoice && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
               <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
                 <CheckCircle2 size={48} />
               </div>
               <h3 className="text-2xl font-black text-white mb-2 tracking-tight">SALE COMPLETED</h3>
               <p className="text-slate-400 text-sm mb-6 font-medium">Invoice No: <span className="text-indigo-400 font-mono tracking-widest uppercase">{lastInvoice.invoiceNumber}</span></p>
               <div className="grid grid-cols-2 gap-3 w-full">
                  <button onClick={() => setSuccess(false)} className="bg-slate-800 text-white font-bold py-3 rounded-xl hover:bg-slate-700 transition-all text-xs uppercase tracking-widest">New Sale</button>
                  <button 
                    onClick={() => printThermalReceipt({
                      ...lastInvoice,
                      items: lastInvoice.items || cart,
                      paymentDetails: lastInvoice.paymentDetails || paymentEntries,
                      totalAmount: lastInvoice.totalAmount || totalAmount,
                      paidAmount: lastInvoice.paidAmount || totalPaid,
                      changeAmount: lastInvoice.changeAmount || changeAmount,
                      paymentStatus: lastInvoice.paymentStatus || 'Paid'
                    })}
                    className="bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-500 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Printer size={14} /> Reprint
                  </button>
               </div>
            </div>
          )}

          {error && (
            <div className="absolute top-24 left-6 right-6 bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-400 animate-in slide-in-from-top-4">
              <AlertCircle size={20} />
              <p className="text-xs font-bold">{error}</p>
              <button onClick={() => setError('')} className="ml-auto text-slate-500 hover:text-white"><X size={16} /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default POS;
