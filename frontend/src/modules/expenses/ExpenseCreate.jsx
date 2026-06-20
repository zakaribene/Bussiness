import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Receipt, Save, Landmark, 
  Layers, Calendar, Info, AlertCircle, 
  CheckCircle2, TrendingDown, Clock, Wallet
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ExpenseCreate = () => {
  const [formData, setFormData] = useState({
    description: '',
    amount: 0,
    category: 'Other',
    expenseDate: new Date().toISOString().split('T')[0],
    accountId: ''
  });
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/accounts', {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setAccounts(data.filter(a => a.type === 'Asset' && a.name !== 'Debt Account'));
      } catch (err) {
        console.error('Error fetching accounts:', err);
      } finally {
        setFetching(false);
      }
    };
    fetchAccounts();
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: name === 'amount' ? parseFloat(value) : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.accountId) {
      setError('Please select a source ledger account.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/expenses', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/expenses'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error recording operational cost');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-rose-500/10">
      {/* Header Section */}
      <div className="flex items-center space-x-4">
        <Link to="/expenses" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">Operational Burn Log</h1>
          <p className="text-slate-500 text-sm font-medium">Record utility costs, maintenance fees, and administrative outflows against the corporate ledger.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* main Form Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
           {success && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-300">
              <div className="w-24 h-24 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-rose-500/20 border border-rose-500/30">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-white mb-3 tracking-tighter uppercase">Expense Recorded!</h2>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">The operational cost has been successfully synchronized and the ledger balance updated.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">
            {error && (
              <div className="flex items-center space-x-3 text-rose-400 bg-rose-500/10 border border-rose-500/20 px-5 py-4 rounded-2xl text-sm font-bold">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Primary Context */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Expenditure Annotation</label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-rose-500 transition-colors">
                      <Receipt size={18} />
                    </div>
                    <input 
                      type="text" 
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="e.g. Server Maintenance Fee"
                      required
                      className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-2xl py-4 pl-14 pr-6 text-white font-black uppercase tracking-tight outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Vertical Classification</label>
                      <div className="relative">
                        <Layers className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <select 
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white text-[11px] font-black uppercase outline-none transition-all cursor-pointer appearance-none tracking-widest"
                        >
                          <option value="Rent">Rent</option>
                          <option value="Utilities">Utilities</option>
                          <option value="Salaries">Salaries</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Maintenance">Maintenance</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Execution Date</label>
                      <div className="relative group">
                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
                        <input 
                          type="date" 
                          name="expenseDate"
                          value={formData.expenseDate}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 pl-14 pr-6 text-white text-[11px] font-black outline-none transition-all appearance-none"
                        />
                      </div>
                   </div>
                </div>
              </div>

              {/* Financial Logic */}
              <div className="space-y-8">
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] pl-1">Source Asset Ledger</label>
                    <div className="relative">
                      <Landmark className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                      <select 
                        name="accountId"
                        value={formData.accountId}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-950 border border-slate-800 focus:border-rose-500 rounded-2xl py-4 pl-14 pr-6 text-white text-xs font-black uppercase outline-none transition-all cursor-pointer appearance-none tracking-widest"
                      >
                        <option value="">Select Account Node</option>
                        {accounts.map(acc => (
                           <option key={acc._id} value={acc._id}>{acc.name} (${acc.balance.toLocaleString()})</option>
                        ))}
                      </select>
                    </div>
                 </div>

                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] pl-1 font-sans">Outflow Magnitude ($)</label>
                    <div className="relative group">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-rose-500 transition-colors">
                        <TrendingDown size={24} />
                      </div>
                      <input 
                        type="number" 
                        name="amount"
                        step="0.01"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        required
                        className="w-full bg-slate-950 border-2 border-slate-800 focus:border-rose-500 rounded-2xl py-5 pl-14 pr-6 text-white font-black text-3xl outline-none transition-all shadow-inner placeholder:text-slate-900"
                      />
                    </div>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-800/60 flex justify-end space-x-6 items-center">
              <Link to="/expenses" className="text-slate-500 font-bold hover:text-white transition-colors text-sm uppercase tracking-widest">Abort recording</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-rose-600 hover:bg-rose-500 text-white font-black py-4 px-12 rounded-2xl shadow-2xl shadow-rose-500/20 active:scale-95 transition-all disabled:opacity-50 flex items-center space-x-4 uppercase tracking-[0.2em] text-xs"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> : <>
                  <Save size={18} className="border-none" />
                  <span>Execute Debit</span>
                </>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 space-y-8 relative group overflow-hidden shadow-2xl">
             <TrendingDown size={80} className="absolute -left-6 -bottom-6 text-rose-500/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
             <h3 className="text-lg font-black text-white flex items-center tracking-tight uppercase">
               <Info size={20} className="mr-4 text-rose-500" />
               Capital Guard
             </h3>
             <ul className="space-y-5 text-slate-500 text-xs font-semibold leading-relaxed">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-rose-500/20"></div>
                  <span>Selecting an account node will immediately decrement its live balance.</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 mr-4 shrink-0 shadow-lg shadow-indigo-500/20"></div>
                  <span>Ensure sufficient liquidity exists in the source node before execution.</span>
                </li>
             </ul>
          </div>

          <div className="bg-slate-950/20 border border-slate-800 rounded-3xl p-10 space-y-4">
             <div className="flex items-center space-x-3">
                <Clock size={16} className="text-slate-600" />
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Audit Policy</h3>
             </div>
             <p className="text-xs text-slate-500 leading-relaxed italic font-medium">
               Expense logs are immutable records. Any reversal must be handled through manual accounting adjustments.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCreate;
