import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { DollarSign, TrendingUp, CreditCard, Users } from 'lucide-react';
import { platformAnalytics } from '../../services/mockData';

export default function AdminRevenue() {
  const revenueData = platformAnalytics.getRevenueData();

  const mrr = [
    { plan: 'Professional', count: 28, revenue: 8372, color: '#0ea5e9' },
    { plan: 'Enterprise', count: 12, revenue: 36000, color: '#8b5cf6' },
    { plan: 'Free', count: 47, revenue: 0, color: '#64748b' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>Revenue</h1>
        <p className="text-slate-400 text-sm mt-1">Platform subscription revenue and billing analytics</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'MRR', value: '$44,372', change: '+12.4%', icon: DollarSign, color: '#10b981' },
          { label: 'ARR', value: '$532,464', change: '+8.2%', icon: TrendingUp, color: '#0ea5e9' },
          { label: 'Paying Tenants', value: '40', change: '+3 this month', icon: CreditCard, color: '#8b5cf6' },
          { label: 'Avg. Revenue/Tenant', value: '$1,109', change: '+5.1%', icon: Users, color: '#f59e0b' },
        ].map((kpi, i) => (
          <div key={i} className="p-5 rounded-2xl bg-slate-800 border border-slate-700">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}20` }}>
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <span className="text-xs text-emerald-400 font-medium">{kpi.change}</span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{kpi.value}</div>
            <div className="text-slate-500 text-xs">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700">
        <h3 className="text-white font-bold text-lg mb-5">Revenue Growth</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 12 }}
              formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#revGrad)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* MRR Breakdown */}
      <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700">
        <h3 className="text-white font-bold text-lg mb-5">Revenue by Plan</h3>
        <div className="space-y-4">
          {mrr.map((plan, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-32 flex-shrink-0">
                <span className="text-slate-300 text-sm font-medium">{plan.plan}</span>
                <div className="text-xs text-slate-500">{plan.count} orgs</div>
              </div>
              <div className="flex-1">
                <div className="h-3 rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${plan.revenue ? (plan.revenue / 36000) * 100 : 2}%`, background: plan.color }}
                  />
                </div>
              </div>
              <div className="w-24 text-right">
                <span className="text-white font-bold text-sm">${plan.revenue.toLocaleString()}</span>
                <div className="text-xs text-slate-500">MRR</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
