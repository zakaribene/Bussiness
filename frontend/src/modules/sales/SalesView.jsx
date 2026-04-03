import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, CreditCard, Calendar, User, 
  Hash, Package, Truck, Printer, FileText,
  AlertCircle, CheckCircle2, ShoppingCart, 
  UserRound, Clock, Receipt, Banknote,
  Edit3, Save, X, Plus
} from 'lucide-react';

const SalesView = () => {
  const { id } = useParams();
  const [sale, setSale] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingPayment, setEditingPayment] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [editPayments, setEditPayments] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [saleRes, payRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/sales/${id}`, {
            headers: { Authorization: `Bearer ${currentUser.token}` }
          }),
          axios.get('http://localhost:5000/api/payment-methods', {
            headers: { Authorization: `Bearer ${currentUser.token}` }
          })
        ]);
        setSale(saleRes.data);
        setPaymentMethods(payRes.data);
      } catch (error) {
        console.error('Error fetching sale details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, currentUser]);

  // Thermal receipt printing
  const printThermalReceipt = () => {
    if (!sale) return;
    const receiptWindow = window.open('', '_blank', 'width=300,height=600');
    if (!receiptWindow) return;

    const itemRows = sale.items.map(item => 
      `<tr>
        <td style="text-align:left;padding:2px 0;font-size:11px;">${item.product?.name || 'Item'}</td>
        <td style="text-align:center;font-size:11px;">${item.quantity}</td>
        <td style="text-align:right;font-size:11px;">$${(item.subtotal || 0).toFixed(2)}</td>
      </tr>`
    ).join('');

    const paymentRows = (sale.paymentDetails || []).map(p => 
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
          <p style="margin:2px 0;font-size:10px;">${new Date(sale.saleDate).toLocaleString()}</p>
        </div>
        <div style="border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <p style="font-size:11px;margin:2px 0;"><strong>Invoice:</strong> #${sale.invoiceNumber}</p>
          <p style="font-size:11px;margin:2px 0;"><strong>Customer:</strong> ${sale.customer?.name || 'Walk-in Guest'}</p>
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
            <span>$${(sale.totalAmount || 0).toFixed(2)}</span>
          </div>
        </div>
        <div style="border-bottom:1px dashed #000;padding-bottom:5px;margin-bottom:5px;">
          <p style="font-size:10px;font-weight:bold;margin:3px 0;">PAYMENTS:</p>
          ${paymentRows}
          <div style="display:flex;justify-content:space-between;font-size:11px;padding:2px 0;font-weight:bold;">
            <span>Paid</span>
            <span>$${(sale.paidAmount || 0).toFixed(2)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;padding:2px 0;font-weight:bold;">
            <span>Change</span>
            <span>$${(sale.changeAmount || 0).toFixed(2)}</span>
          </div>
          ${sale.paymentStatus === 'Debt' || sale.paymentStatus === 'Partial' ? 
            `<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0;font-weight:bold;color:red;">
              <span>BALANCE DUE</span>
              <span>$${((sale.totalAmount || 0) - (sale.paidAmount || 0)).toFixed(2)}</span>
            </div>` : ''}
        </div>
        <div style="text-align:center;padding-top:8px;">
          <p style="font-size:10px;margin:2px 0;">Status: <strong>${sale.paymentStatus}</strong></p>
          <p style="font-size:10px;margin:8px 0;">Thank you for your business!</p>
          <p style="font-size:9px;color:#888;">Powered by Bussenis</p>
        </div>
        <script>window.onload=function(){window.print();}</script>
      </body></html>
    `);
    receiptWindow.document.close();
  };

  // Payment editing
  const startEditPayment = () => {
    setEditPayments([...(sale.paymentDetails || [])]);
    setEditingPayment(true);
  };

  const addEditPaymentEntry = () => {
    setEditPayments([...editPayments, { method: paymentMethods[0]?.name || 'Cash', amount: 0 }]);
  };

  const removeEditPaymentEntry = (idx) => {
    if (editPayments.length === 1) return;
    setEditPayments(editPayments.filter((_, i) => i !== idx));
  };

  const updateEditPayment = (idx, field, value) => {
    const updated = [...editPayments];
    updated[idx][field] = field === 'amount' ? (parseFloat(value) || 0) : value;
    setEditPayments(updated);
  };

  const savePaymentEdit = async () => {
    setSaving(true);
    try {
      const validPayments = editPayments.filter(e => e.amount > 0);
      const newPaidAmount = validPayments.reduce((acc, e) => acc + e.amount, 0);
      const newPaymentStatus = newPaidAmount >= sale.totalAmount ? 'Paid' : (newPaidAmount > 0 ? 'Partial' : 'Debt');
      
      const { data } = await axios.put(`http://localhost:5000/api/sales/${id}/payment`, {
        paymentDetails: validPayments,
        paidAmount: newPaidAmount,
        changeAmount: Math.max(0, newPaidAmount - sale.totalAmount),
        paymentStatus: newPaymentStatus
      }, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSale(data);
      setEditingPayment(false);
      setSaveSuccess('Payment updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating payment:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  if (!sale) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500">
      <AlertCircle size={48} className="mb-4 text-rose-500/50" />
      <h2 className="text-xl font-bold text-white">Invoice Not Found</h2>
      <Link to="/sales" className="text-indigo-400 hover:text-indigo-300 mt-2 flex items-center">
        <ArrowLeft size={16} className="mr-2" />
        Back to Ledger
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Success Banner */}
      {saveSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl flex items-center gap-3 text-emerald-400 animate-in slide-in-from-top-4">
          <CheckCircle2 size={20} />
          <p className="text-sm font-bold">{saveSuccess}</p>
        </div>
      )}

      {/* Header & Record Meta */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <Link to="/sales" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
             <div className="flex items-center space-x-3 mb-1">
               <h1 className="text-3xl font-bold text-white">Transaction Invoice</h1>
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-opacity-20 ${
                  sale.paymentStatus === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500' : 
                  sale.paymentStatus === 'Partial' ? 'bg-amber-500/10 text-amber-400 border-amber-500' :
                  'bg-rose-500/10 text-rose-400 border-rose-500'
                }`}>
                  {sale.paymentStatus}
                </span>
             </div>
             <p className="text-slate-500 text-sm font-medium flex items-center">
               Invoice No: <span className="font-mono text-indigo-400 ml-2 tracking-widest uppercase font-black">#{sale.invoiceNumber}</span>
             </p>
          </div>
        </div>
        <div className="flex space-x-3">
           <button 
             onClick={printThermalReceipt}
             className="flex-1 md:flex-none px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 font-bold hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center space-x-2 shadow-lg active:scale-95"
           >
             <Printer size={18} />
             <span>Print Receipt</span>
           </button>
           <button 
             onClick={startEditPayment}
             className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-bold transition-all flex items-center justify-center space-x-2 shadow-xl shadow-indigo-500/20 active:scale-95"
           >
             <Edit3 size={18} />
             <span>Edit Payment</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Invoice Item List */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
           <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center space-x-4">
              <Receipt size={20} className="text-indigo-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">Line Items Detail</h3>
           </div>
           
           <div className="flex-1 overflow-x-auto selection:bg-indigo-500/20">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/20">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Product SKU</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Unit Price</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">QTY</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {sale.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-indigo-600/[0.01] transition-all group">
                      <td className="px-6 py-5">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-600 group-hover:text-indigo-400 transition-colors">
                            <Package size={18} />
                          </div>
                          <div>
                            <p className="text-[13px] font-bold text-white group-hover:text-indigo-400 transition-colors">{item.product?.name || 'Unknown Item'}</p>
                            <p className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase font-black">{item.product?.sku || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-center font-bold text-slate-400 text-xs">
                        ${(item.price || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-5 text-center font-bold text-slate-300 text-sm">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-5 text-right font-black text-white text-sm">
                        ${(item.subtotal || 0).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>

           {/* Summary Balance Card */}
           <div className="p-8 bg-slate-950/30 border-t border-slate-800 space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                  <span>Order Subtotal</span>
                  <span className="text-white text-xs">${(sale.totalAmount || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-indigo-400 font-black uppercase tracking-widest text-xs border-t border-slate-800 pt-6">
                  <span className="flex items-center"><CheckCircle2 size={14} className="mr-2" /> Grand Total</span>
                  <span className="text-3xl text-white font-black leading-none">${(sale.totalAmount || 0).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="pt-4 grid grid-cols-2 gap-4">
                 <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/40">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Amount Paid</p>
                    <p className="text-xl font-black text-emerald-400">${(sale.paidAmount || 0).toFixed(2)}</p>
                 </div>
                 <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/40">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">
                      {(sale.totalAmount - sale.paidAmount) > 0 ? 'Balance Due' : 'Change'}
                    </p>
                    <p className={`text-xl font-black ${(sale.totalAmount - sale.paidAmount) > 0 ? 'text-rose-400' : 'text-white'}`}>
                      ${(sale.totalAmount - sale.paidAmount) > 0 
                        ? (sale.totalAmount - sale.paidAmount).toFixed(2) 
                        : (sale.changeAmount || 0).toFixed(2)
                      }
                    </p>
                 </div>
              </div>
           </div>
        </div>

        {/* Sidebar Context Cards */}
        <div className="space-y-6">
           {/* Payment Details */}
           <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative overflow-hidden">
             <h3 className="text-lg font-bold text-white flex items-center">
               <CreditCard size={20} className="mr-3 text-indigo-400" />
               Payment Details
             </h3>
             
             {editingPayment ? (
               <div className="space-y-3">
                 {editPayments.map((entry, idx) => (
                   <div key={idx} className="flex gap-2 items-center">
                     <select 
                       className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-white outline-none cursor-pointer"
                       value={entry.method}
                       onChange={(e) => updateEditPayment(idx, 'method', e.target.value)}
                     >
                       {paymentMethods.map(pm => (
                         <option key={pm._id} value={pm.name}>{pm.name}</option>
                       ))}
                       {paymentMethods.length === 0 && <option value="Cash">Cash</option>}
                     </select>
                     <input 
                       type="number"
                       className="w-24 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2.5 px-3 text-xs text-white font-black outline-none"
                       value={entry.amount || ''}
                       onChange={(e) => updateEditPayment(idx, 'amount', e.target.value)}
                     />
                     {editPayments.length > 1 && (
                       <button onClick={() => removeEditPaymentEntry(idx)} className="p-1 text-slate-600 hover:text-rose-500">
                         <X size={14} />
                       </button>
                     )}
                   </div>
                 ))}
                 <button onClick={addEditPaymentEntry} className="text-[9px] font-black text-indigo-400 uppercase tracking-widest flex items-center hover:text-white transition-colors">
                   <Plus size={10} className="mr-1" /> Add Method
                 </button>
                 <div className="flex gap-2 pt-2">
                   <button onClick={savePaymentEdit} disabled={saving} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-2 active:scale-95 transition-all">
                     <Save size={14} /> {saving ? 'Saving...' : 'Save'}
                   </button>
                   <button onClick={() => setEditingPayment(false)} className="px-4 py-2 bg-slate-800 text-slate-400 font-bold rounded-xl text-xs hover:text-white transition-colors">
                     Cancel
                   </button>
                 </div>
               </div>
             ) : (
               <div className="space-y-3">
                 {(sale.paymentDetails || []).map((p, idx) => (
                   <div key={idx} className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800 flex items-center justify-between">
                     <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-indigo-400">
                         <Banknote size={16} />
                       </div>
                       <span className="text-xs font-black text-white uppercase tracking-widest">{p.method}</span>
                     </div>
                     <span className="text-sm font-black text-emerald-400">${(p.amount || 0).toFixed(2)}</span>
                   </div>
                 ))}
               </div>
             )}
           </div>

           {/* Client Snapshot */}
           <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 relative group overflow-hidden">
              <User size={80} className="absolute -right-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
              <h3 className="text-lg font-bold text-white flex items-center">
                <UserRound size={20} className="mr-3 text-indigo-400" />
                Stakeholder Details
              </h3>
              <div className="space-y-5">
                 <div className="p-5 bg-slate-950/50 rounded-2xl border border-slate-800 flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-500">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Customer Entity</p>
                      <p className="text-[13px] font-bold text-white tracking-tight">{sale.customer?.name || 'Walk-in Guest'}</p>
                    </div>
                 </div>

                 <div className="flex items-center space-x-4 px-2 translate-x-1">
                    <Clock size={18} className="text-slate-600" />
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Entry Timestamp</p>
                      <p className="text-xs font-bold text-slate-300">{new Date(sale.saleDate).toLocaleString()}</p>
                    </div>
                 </div>

                 <div className="flex items-center space-x-4 px-2 translate-x-1">
                    <User size={18} className="text-slate-600" />
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Seller</p>
                      <p className="text-xs font-bold text-indigo-400">{sale.seller?.name || 'System Operator'}</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SalesView;
