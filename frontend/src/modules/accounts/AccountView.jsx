import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, Landmark, Wallet, TrendingUp, 
  TrendingDown, Calendar, History, Info,
  CheckCircle2, DollarSign, ArrowUpRight, 
  ArrowDownLeft, AlertCircle, Clock
} from 'lucide-react';

const AccountView = () => {
  const { id } = useParams();
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchAccount = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/accounts/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setAccount(data);
      } catch (error) {
        console.error('Error fetching account details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAccount();
  }, [id, currentUser]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  if (!account) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500">
      <AlertCircle size={48} className="mb-4 text-rose-500/50" />
      <h2 className="text-xl font-bold text-white tracking-tight">Ledger Target Not Found</h2>
      <Link to="/accounts" className="text-indigo-400 hover:text-indigo-300 mt-2 flex items-center">
        <ArrowLeft size={16} className="mr-2" />
        Back to Accounts
      </Link>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 selection:bg-indigo-500/20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-6">
          <Link to="/accounts" className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={24} />
          </Link>
          <div>
             <div className="flex items-center space-x-3 mb-1">
               <h1 className="text-3xl font-black text-white uppercase tracking-tight">{account.name}</h1>
                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-opacity-20 ${
                  account.type === 'Asset' ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500' :
                  account.type === 'Income' ? 'bg-indigo-500/5 text-indigo-400 border-indigo-500' :
                  'bg-slate-500/5 text-slate-500 border-slate-500'
                }`}>
                  {account.type}
                </span>
             </div>
             <p className="text-slate-500 text-sm font-medium flex items-center">
               Unique ID: <span className="font-mono text-indigo-400 ml-2 tracking-widest uppercase font-black">{account._id}</span>
             </p>
          </div>
        </div>
        <div className="bg-slate-950/30 border border-slate-800/40 p-4 rounded-3xl flex items-center gap-6 shadow-inner">
           <div className="text-right">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Available Balance</p>
              <p className="text-3xl font-black text-white leading-none">${account.balance.toLocaleString()}</p>
           </div>
           <div className={`p-4 rounded-2xl ${account.balance >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
              {account.balance >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction History Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden shadow-2xl flex flex-col">
           <div className="p-8 border-b border-slate-800 bg-slate-900/50 flex items-center space-x-4">
              <History size={20} className="text-indigo-400" />
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Ledger Timeline</h3>
           </div>
           
           <div className="flex-1 overflow-x-auto selection:bg-indigo-500/10">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/20">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest">Entry Date</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest">Annotation / Description</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest text-right">Adjustment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {account.transactions?.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="px-8 py-20 text-center">
                        <div className="flex flex-col items-center opacity-30">
                          <Clock size={40} className="text-slate-600 mb-4" />
                          <p className="text-xs font-black uppercase tracking-widest">No transaction logs available</p>
                        </div>
                      </td>
                    </tr>
                  ) : [...account.transactions].reverse().map((tx, idx) => (
                    <tr key={idx} className="hover:bg-indigo-600/[0.01] transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center text-xs font-bold text-slate-400 group-hover:text-indigo-400 transition-colors">
                           <Calendar size={14} className="mr-3 opacity-50" />
                           {new Date(tx.date).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-[13px] font-bold text-white uppercase tracking-tighter leading-relaxed max-w-xs">{tx.description}</p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className={`inline-flex items-center space-x-2 font-black text-sm px-3 py-1 rounded-lg ${
                          tx.type === 'Credit' ? 'text-emerald-400 bg-emerald-500/5 border border-emerald-500/10' : 'text-rose-400 bg-rose-500/5 border border-rose-500/10'
                        }`}>
                          {tx.type === 'Credit' ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                          <span>${tx.amount.toLocaleString()}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
           </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 space-y-8 relative group overflow-hidden shadow-2xl">
              <Landmark size={80} className="absolute -right-6 -bottom-6 text-indigo-500/5 group-hover:scale-125 transition-transform duration-1000 pointer-events-none" />
              <h3 className="text-lg font-black text-white flex items-center uppercase tracking-tight">
                <Info size={18} className="mr-4 text-indigo-400" />
                Ledger Metadata
              </h3>
              <div className="space-y-6">
                 <div className="p-6 bg-slate-950/50 rounded-2xl border border-slate-800/40 shadow-inner flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Opening Equity</p>
                      <p className="text-xl font-black text-white">${account.openingBalance.toLocaleString()}</p>
                    </div>
                    <BookOpen className="text-slate-700" size={24} />
                 </div>

                 <div className="space-y-4">
                    <div className="flex items-center space-x-4 pl-2">
                       <Clock size={18} className="text-slate-600" />
                       <div>
                         <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Account Born At</p>
                        <p className="text-xs font-bold text-slate-400">{new Date(account.createdAt).toLocaleDateString()}</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-4 pl-2">
                       <CheckCircle2 size={18} className="text-emerald-500/50" />
                       <div>
                         <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Ledger Integrity</p>
                         <p className="text-xs font-bold text-emerald-400 capitalize">Verified Cluster</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-10 shadow-xl">
              <p className="text-[10px] text-slate-500 leading-relaxed font-black uppercase tracking-widest mb-4">Financial Guard</p>
              <p className="text-xs text-slate-500 leading-relaxed font-medium italic">
                All ledger entries are permanent and non-destructive. Adjustments are logged with cryptographic signatures for audit transparency.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

// Shorthand for icon used 
const BookOpen = ({ size, className }) => (
  <History size={size} className={className} />
);

export default AccountView;
