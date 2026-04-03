import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, CheckCircle2, AlertCircle, ArrowLeft, 
  Settings, Package, ShoppingCart, BarChart3, Users, 
  Wallet, FileText, Database, Lock, Key, ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const RoleCreate = () => {
  const [roleName, setRoleName] = useState('');
  const [permissions, setPermissions] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const [loadingPermissions, setLoadingPermissions] = useState(true);

  useEffect(() => {
    const fetchPermissions = async () => {
      setLoadingPermissions(true);
      try {
        const { data } = await axios.get('http://localhost:5000/api/auth/permissions', {
          headers: { Authorization: `Bearer ${currentUser?.token}` }
        });
        setPermissions(data);
        setError('');
      } catch (err) {
        console.error('Error fetching permissions:', err);
        setError('System could not retrieve permission matrix. Ensure the server is online.');
      } finally {
        setLoadingPermissions(false);
      }
    };
    if (currentUser?.token) fetchPermissions();
  }, [currentUser]);

  const handleTogglePermission = (id) => {
    setSelectedPermissions(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSelectModule = (moduleName) => {
    const modulePerms = permissions.filter(p => p.module === moduleName).map(p => p._id);
    const allSelected = modulePerms.every(id => selectedPermissions.includes(id));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !modulePerms.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...modulePerms])]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedPermissions.length === 0) {
      return setError('Please select at least one permission.');
    }
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/auth/roles', {
        name: roleName,
        permissions: selectedPermissions
      }, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setSuccess(true);
      setTimeout(() => navigate('/security/roles'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating role');
    } finally {
      setLoading(false);
    }
  };

  const getModuleIcon = (mod) => {
    switch (mod) {
      case 'Security': return <Lock size={18} />;
      case 'Products': return <Package size={18} />;
      case 'Inventory': return <Database size={18} />;
      case 'Sales': return <ShoppingCart size={18} />;
      case 'Reports': return <FileText size={18} />;
      case 'Accounting': return <Wallet size={18} />;
      default: return <Settings size={18} />;
    }
  };

  // Group permissions by module
  const groupedPermissions = permissions.reduce((acc, curr) => {
    if (!acc[curr.module]) acc[curr.module] = [];
    acc[curr.module].push(curr);
    return acc;
  }, {});

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/security/roles" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text">Define New Role</h1>
            <p className="text-slate-400 text-sm">Assign granular permissions to control access to system features.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 relative">
        {/* Success Overlay */}
        {success && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 rounded-3xl animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20 border border-emerald-500/30">
              <CheckCircle2 size={56} />
            </div>
            <h2 className="text-3xl font-black text-white mb-3">Role Defined!</h2>
            <p className="text-slate-400 max-w-xs text-center font-medium">The new access level has been registered. Redirecting...</p>
          </div>
        )}

        {/* Role Name Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-indigo-500/5 transition-transform group-hover:scale-125 duration-700">
            <Shield size={120} />
          </div>
          <div className="max-w-md space-y-4 relative z-10">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest pl-1">Role Identifier Name</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Key size={18} />
              </div>
              <input 
                type="text" 
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="e.g. Sales Manager, Warehouse Lead"
                required
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-700 outline-none transition-all text-lg font-bold shadow-inner"
              />
            </div>
            <p className="text-[10px] text-slate-500 italic pl-1">Give the role a clear, descriptive name that reflects its level of authority.</p>
          </div>
        </div>

        {/* Permissions Grid Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Settings size={20} className="mr-3 text-indigo-400" />
              Configure Permission Matrix
            </h3>
            <div className="flex items-center space-x-4 text-xs font-bold bg-slate-900/50 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-500 uppercase tracking-widest">Selected:</span>
              <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{selectedPermissions.length} Functions</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(groupedPermissions).map(modName => (
              <div key={modName} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:bg-slate-900 transition-all border-l-4 border-l-transparent hover:border-l-indigo-500">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-2 text-white">
                    <span className="text-indigo-400 p-1.5 bg-indigo-500/10 rounded-lg">{getModuleIcon(modName)}</span>
                    <span className="font-bold text-sm">{modName} Module</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleSelectModule(modName)}
                    className="text-[10px] px-2 py-1 bg-slate-950 text-slate-400 hover:text-white rounded border border-slate-800 uppercase font-black tracking-widest transition-colors active:scale-95"
                  >
                    Select All
                  </button>
                </div>

                <div className="space-y-2">
                  {groupedPermissions[modName].map(perm => (
                    <label 
                      key={perm._id} 
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedPermissions.includes(perm._id) 
                        ? 'bg-indigo-600/10 border-indigo-500/30 text-white' 
                        : 'bg-slate-950/30 border-slate-800 text-slate-500 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input 
                          type="checkbox"
                          className="hidden"
                          checked={selectedPermissions.includes(perm._id)}
                          onChange={() => handleTogglePermission(perm._id)}
                        />
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                          selectedPermissions.includes(perm._id) ? 'bg-indigo-500 border-indigo-400' : 'bg-transparent border-slate-700'
                        }`}>
                          {selectedPermissions.includes(perm._id) && <CheckCircle2 size={12} className="text-white" />}
                        </div>
                        <span className="text-xs font-semibold capitalize">{perm.action} Access</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Save Button */}
        <div className="fixed bottom-10 inset-x-0 mx-auto max-w-7xl px-8 z-30">
          <div className="bg-slate-900/80 backdrop-blur-xl border border-white/5 rounded-2xl p-4 shadow-2xl flex justify-between items-center ring-1 ring-white/10">
            <div className="flex items-center space-x-3 ml-2">
              <ShieldCheck size={20} className="text-emerald-400" />
              <p className="text-slate-400 text-sm font-medium">Configure all active roles before saving system changes.</p>
            </div>
            <div className="flex space-x-4">
              <Link to="/security/roles" className="px-6 py-3 text-slate-400 font-bold hover:text-white transition-colors">Discard</Link>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-500 px-10 py-3 rounded-xl text-white font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center space-x-2 active:scale-95"
              >
                {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : <>
                  <Database size={18} />
                  <span>Register Role Permissions</span>
                </> }
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RoleCreate;
