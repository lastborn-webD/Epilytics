import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Building2, Search, Filter, MoreVertical, Check, X, Trash2,
  Users, Calendar, Globe, Crown, Shield, AlertTriangle, Eye
} from 'lucide-react';
import { tenantService } from '../../services/mockData';
import { toast } from 'sonner';

const statusColors = {
  approved: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  pending: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  suspended: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
};

const planColors = {
  free: 'text-slate-400',
  professional: 'text-sky-400',
  enterprise: 'text-violet-400',
};

export default function AdminTenants() {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    tenantService.getAllTenants().then((data) => {
      setTenants(data);
      setLoading(false);
    });
  }, []);

  const handleApprove = async (tenant) => {
    setActionLoading(tenant.id);
    try {
      await tenantService.approveTenant(tenant.tenantId);
      setTenants((prev) => prev.map((t) => t.id === tenant.id ? { ...t, status: 'approved' } : t));
      toast.success(`${tenant.name} has been approved!`);
    } catch (err) {
      toast.error('Failed to approve tenant');
    } finally {
      setActionLoading(null);
    }
  };

  const handleSuspend = async (tenant) => {
    setActionLoading(tenant.id);
    try {
      await tenantService.suspendTenant(tenant.tenantId);
      setTenants((prev) => prev.map((t) => t.id === tenant.id ? { ...t, status: 'suspended' } : t));
      toast.warning(`${tenant.name} has been suspended`);
    } catch (err) {
      toast.error('Failed to suspend tenant');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (tenant) => {
    if (!confirm(`Are you sure you want to delete ${tenant.name}?`)) return;
    setActionLoading(tenant.id);
    try {
      await tenantService.deleteTenant(tenant.tenantId);
      setTenants((prev) => prev.filter((t) => t.id !== tenant.id));
      toast.success(`${tenant.name} deleted`);
    } catch (err) {
      toast.error('Failed to delete tenant');
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = tenants.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.country.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>Organizations</h1>
          <p className="text-slate-400 text-sm mt-1">Manage all registered tenant organizations</p>
        </div>
        <div className="text-sm text-slate-400 bg-slate-800 border border-slate-700 px-3 py-2 rounded-xl">
          Total: <span className="text-white font-bold">{tenants.length}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Approved', count: tenants.filter(t => t.status === 'approved').length, color: '#10b981' },
          { label: 'Pending', count: tenants.filter(t => t.status === 'pending').length, color: '#f59e0b' },
          { label: 'Suspended', count: tenants.filter(t => t.status === 'suspended').length, color: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="p-4 rounded-2xl bg-slate-800 border border-slate-700">
            <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.count}</div>
            <div className="text-slate-400 text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 flex-1 min-w-48">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none text-slate-200 placeholder-slate-500"
            placeholder="Search organizations..."
          />
        </div>
        {['all', 'approved', 'pending', 'suspended'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
              statusFilter === s
                ? 'bg-sky-500 text-white'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-500'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Tenants Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-4">
          {filtered.map((tenant, i) => {
            const sc = statusColors[tenant.status] || statusColors.pending;
            return (
              <motion.div
                key={tenant.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {tenant.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">{tenant.name}</h3>
                      <p className="text-slate-400 text-xs">{tenant.type}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${sc.bg} ${sc.text} ${sc.border}`}>
                    {tenant.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-400 text-xs">{tenant.country}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-400 text-xs">{tenant.userCount || 1} users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Crown className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className={`text-xs font-medium capitalize ${planColors[tenant.plan] || 'text-slate-400'}`}>{tenant.plan}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="text-slate-400 text-xs">{new Date(tenant.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {tenant.status === 'pending' && (
                    <button
                      onClick={() => handleApprove(tenant)}
                      disabled={actionLoading === tenant.id}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-all disabled:opacity-50"
                    >
                      {actionLoading === tenant.id ? (
                        <div className="w-3 h-3 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
                      ) : <Check className="w-3.5 h-3.5" />}
                      Approve
                    </button>
                  )}

                  {tenant.status === 'approved' && (
                    <button
                      onClick={() => handleSuspend(tenant)}
                      disabled={actionLoading === tenant.id}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all disabled:opacity-50"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Suspend
                    </button>
                  )}

                  {tenant.status === 'suspended' && (
                    <button
                      onClick={() => handleApprove(tenant)}
                      disabled={actionLoading === tenant.id}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-sky-500/20 text-sky-400 border border-sky-500/30 hover:bg-sky-500/30 transition-all disabled:opacity-50"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Reactivate
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(tenant)}
                    disabled={actionLoading === tenant.id}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
