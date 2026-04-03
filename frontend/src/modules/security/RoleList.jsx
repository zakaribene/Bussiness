import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  Plus, Shield, ShieldCheck, ShieldAlert, 
  MoreVertical, Search, Trash2, Edit3, Fingerprint
} from 'lucide-react';
import { Link } from 'react-router-dom';

const RoleList = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/auth/roles', {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setRoles(data);
    } catch (error) {
      console.error('Error fetching roles:', error);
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Roles Management</h1>
          <p className="text-slate-400">Define system access levels and map functional permissions to roles.</p>
        </div>
        <Link 
          to="/security/roles/create"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center space-x-2"
        >
          <Fingerprint size={20} />
          <span>Define New Role</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-indigo-500/50 transition-all group relative overflow-hidden">
            {/* Decorative background icon */}
            <Shield size={120} className="absolute -right-8 -bottom-8 text-indigo-500/5 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity" />

            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <Shield size={24} />
              </div>
              <div className="flex space-x-1">
                <button className="p-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
                  <Edit3 size={18} />
                </button>
                <button className="p-2 rounded-lg hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{role.name}</h3>
                <p className="text-xs text-slate-500 mt-1 uppercase font-black tracking-widest">Access Level: {role.name === 'Admin' ? 'Superuser' : 'Limited'}</p>
              </div>

              <div className="flex items-center space-x-2 text-xs font-bold text-slate-400">
                <div className="px-2 py-1 bg-slate-800 rounded-md border border-slate-700">
                  {role.permissions?.length || 0} Permissions
                </div>
                {role.name === 'Admin' && (
                  <span className="text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">Full Access</span>
                )}
              </div>

              {/* Sample permissions preview */}
              <div className="pt-4 mt-4 border-t border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-600 mb-2 tracking-widest">Active Permissions Preview</p>
                <div className="flex flex-wrap gap-2">
                  {role.permissions?.slice(0, 4).map((perm, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-950 text-[10px] text-slate-500 rounded border border-slate-800">
                      {perm.name}
                    </span>
                  ))}
                  {(role.permissions?.length > 4) && (
                    <span className="px-2 py-1 bg-slate-950 text-[10px] text-slate-600 rounded border border-slate-800 italic">
                      +{role.permissions.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Skeleton/Add New Role Slot */}
        <Link 
          to="/security/roles/create"
          className="border-2 border-dashed border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4 hover:border-indigo-500/50 hover:bg-indigo-500/[0.02] transition-all group min-h-[280px]"
        >
          <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all">
            <Plus size={32} />
          </div>
          <div className="text-center">
            <p className="text-slate-400 font-bold group-hover:text-white transition-colors">Create Custom Role</p>
            <p className="text-xs text-slate-600 mt-1">Define granular access rules</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default RoleList;
