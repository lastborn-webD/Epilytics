import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Building2, Users, TrendingUp, Brain, Activity, ArrowUpRight,
  DollarSign, Shield, AlertTriangle, CheckCircle, Clock
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { platformAnalytics, tenantService } from '../../services/mockData';

const COLORS = ['#94a3b8', '#0ea5e9', '#8b5cf6'];

export default function AdminOverview() {
  const [tenants, setTenants] = useState([]);
  const stats = platformAnalytics.getStats();
  const revenueData = platformAnalytics.getRevenueData();
  const planDist = platformAnalytics.getPlanDistribution();

  useEffect(() => {
    tenantService.getAllTenants().then(setTenants).catch(console.error);
  }, []);

  const metricCards = [
    { title: 'Total Organizations', value: stats.totalTenants, change: '+3 this month', icon: Building2, color: '#0ea5e9' },
    { title: 'Platform Users', value: stats.totalUsers.toLocaleString(), change: '+124 this month', icon: Users, color: '#10b981' },
    { title: 'Monthly Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, change: `+${stats.monthlyGrowth}% MoM`, icon: DollarSign, color: '#f59e0b' },
    { title: 'AI Requests', value: stats.aiRequests.toLocaleString(), change: '+18% this month', icon: Brain, color: '#8b5cf6' },
  ];

  const recentTenants = tenants.slice(-3).reverse();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>Platform Overview</h1>
          <p className="text-slate-400 text-sm mt-1">Epilytics Super Admin Control Panel</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800 border border-slate-700 px-3 py-2 rounded-xl">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          All systems operational
        </div>
      </div>

      {/* Alert Banner */}
      {tenants.filter(t => t.status === 'pending').length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <p className="text-amber-300 text-sm font-medium">
              {tenants.filter(t => t.status === 'pending').length} organization(s) pending approval
            </p>
          </div>
          <Link to="/admin/tenants" className="text-xs text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-lg hover:bg-amber-500/10 transition-colors">
            Review Now →
          </Link>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-2xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${card.color}20` }}>
                <card.icon className="w-5 h-5" style={{ color: card.color }} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
            <div className="text-slate-500 text-xs mb-1">{card.title}</div>
            <div className="text-emerald-400 text-xs font-medium">{card.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-800 border border-slate-700">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white font-bold text-lg">Platform Revenue</h3>
            <Link to="/admin/revenue" className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1">
              View Details <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12 }}
                labelStyle={{ color: '#e2e8f0' }}
                formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Plan Distribution */}
        <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700">
          <h3 className="text-white font-bold text-lg mb-5">Plan Distribution</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={planDist} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                {planDist.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {planDist.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className="text-slate-300 text-xs">{item.name}</span>
                </div>
                <span className="text-white text-xs font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Tenants & System Status */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent Tenants */}
        <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold">Recent Organizations</h3>
            <Link to="/admin/tenants" className="text-xs text-sky-400 hover:text-sky-300">View All</Link>
          </div>
          <div className="space-y-3">
            {tenants.slice(0, 4).map((tenant, i) => (
              <div key={tenant.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-700 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  {tenant.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{tenant.name}</p>
                  <p className="text-xs text-slate-400">{tenant.country} • {tenant.type}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    tenant.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
                    tenant.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>{tenant.status}</span>
                  <span className="text-xs text-slate-500 capitalize">{tenant.plan}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700">
          <h3 className="text-white font-bold mb-4">System Status</h3>
          <div className="space-y-3">
            {[
              { service: 'Authentication Service', status: 'operational', uptime: '99.99%' },
              { service: 'Database (Firestore)', status: 'operational', uptime: '99.97%' },
              { service: 'AI/ML Service', status: 'operational', uptime: '99.85%' },
              { service: 'File Storage', status: 'operational', uptime: '99.99%' },
              { service: 'Analytics Engine', status: 'operational', uptime: '99.91%' },
              { service: 'Email Service', status: 'degraded', uptime: '98.20%' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-700 transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${s.status === 'operational' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <span className="text-slate-300 text-sm">{s.service}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-500 text-xs">{s.uptime}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    s.status === 'operational' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
