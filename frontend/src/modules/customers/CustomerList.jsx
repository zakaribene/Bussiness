import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Search, User, Phone, Mail, 
  CreditCard, Award, ChevronRight, Edit3, 
  Trash2, Filter, DollarSign, Wallet
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/customers', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Customer Network</h1>
          <p className="text-slate-400">Manage client profiles, monitor debt levels, and track loyalty point maturation.</p>
        </div>
        <Link 
          to="/customers/create"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>New Profile</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Active Clients</p>
          <p className="text-3xl font-black text-white leading-none">{customers.length}</p>
          <div className="mt-4 flex items-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
             <User size={14} className="mr-1" /> Registered Database
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Outstanding Debt</p>
          <p className="text-3xl font-black text-rose-500 leading-none">
            ${customers.reduce((acc, c) => acc + (c.totalDebt || 0), 0).toLocaleString()}
          </p>
          <div className="mt-4 flex items-center text-[10px] text-rose-500 font-bold uppercase tracking-wider">
             <Wallet size={14} className="mr-1" /> Receivable Assets
          </div>
        </div>
        <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-3xl relative overflow-hidden group">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Loyalty Points Issued</p>
          <p className="text-3xl font-black text-white leading-none">
             {customers.reduce((acc, c) => acc + (c.loyaltyPoints || 0), 0).toLocaleString()}
          </p>
          <div className="mt-4 flex items-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
             <Award size={14} className="mr-1" /> System XP
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center space-x-4">
             <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Find customer by name or phone..." 
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 outline-none w-80 transition-all font-medium"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto selection:bg-indigo-500/20">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/20">
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Client Identity</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Contact Intel</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Debt Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Incentives</th>
                <th className="px-8 py-5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
               {customers.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 mb-4 opacity-50">
                        <User size={32} />
                      </div>
                      <p className="text-slate-400 font-bold">No registered customers</p>
                      <p className="text-slate-600 text-sm mt-1">Start building your client database for debt and loyalty tracking.</p>
                      <Link to="/customers/create" className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-bold flex items-center">
                         Create Profile <ChevronRight size={14} className="ml-1" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : customers.map((customer) => (
                <tr key={customer._id} className="hover:bg-indigo-500/[0.01] transition-all group">
                   <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 group-hover:text-indigo-400 group-hover:scale-110 transition-all shadow-inner">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white uppercase tracking-tight">{customer.name}</p>
                        <p className="text-[10px] text-slate-500 flex items-center mt-0.5">
                          Registered {new Date(customer.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="flex items-center text-[11px] font-mono text-slate-400">
                        <Phone size={12} className="mr-2 text-slate-600" /> {customer.phone || 'N/A'}
                      </div>
                      {customer.email && (
                        <div className="flex items-center text-[10px] text-slate-500 italic">
                          <Mail size={12} className="mr-2 text-slate-600" /> {customer.email}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-lg border text-xs font-black uppercase tracking-widest ${
                      customer.totalDebt > 0 ? 'bg-rose-500/5 text-rose-500 border-rose-500/20' : 'bg-emerald-500/5 text-emerald-400 border-emerald-500/20'
                    }`}>
                      {customer.totalDebt > 0 ? (
                        <>
                          <CreditCard size={12} />
                          <span>${customer.totalDebt.toLocaleString()}</span>
                        </>
                      ) : (
                        <span>Cleared</span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                     <span className="bg-indigo-600/10 text-indigo-400 text-[10px] font-black rounded-lg border border-indigo-500/20 px-3 py-1 uppercase tracking-[0.2em] shadow-inner">
                        {customer.loyaltyPoints || 0} XP
                     </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2">
                       <Link 
                        to={`/customers/update/${customer._id}`}
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-white hover:border-indigo-500 transition-all shadow-inner group/btn"
                        title="Edit Profile"
                      >
                        <Edit3 size={16} />
                      </Link>
                      <button 
                        className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-rose-500 hover:border-rose-500 transition-all shadow-inner"
                        title="Archive Profile"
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

export default CustomerList;
