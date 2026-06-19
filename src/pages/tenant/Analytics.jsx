import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ScatterChart, Scatter
} from 'recharts';
import { BarChart3, Download, Calendar, TrendingUp, TrendingDown, Filter } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { surveillanceData } from '../../services/mockData';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

export default function Analytics() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [period, setPeriod] = useState('12m');
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const trends = surveillanceData.getDiseaseTrends();
  const ageData = surveillanceData.getAgeDistribution();
  const gender = surveillanceData.getGenderDistribution();
  const treatment = surveillanceData.getTreatmentCoverage();
  const regional = surveillanceData.getRegionalData();

  const researchOutput = [
    { month: 'Jan', publications: 3, datasets: 8, reports: 5 },
    { month: 'Feb', publications: 4, datasets: 10, reports: 7 },
    { month: 'Mar', publications: 2, datasets: 12, reports: 6 },
    { month: 'Apr', publications: 6, datasets: 9, reports: 8 },
    { month: 'May', publications: 5, datasets: 14, reports: 9 },
    { month: 'Jun', publications: 7, datasets: 11, reports: 10 },
    { month: 'Jul', publications: 4, datasets: 15, reports: 7 },
    { month: 'Aug', publications: 8, datasets: 13, reports: 11 },
    { month: 'Sep', publications: 6, datasets: 16, reports: 8 },
    { month: 'Oct', publications: 9, datasets: 18, reports: 12 },
  ];

  const kpis = [
    { label: 'Avg. Treatment Coverage', value: '74.3%', change: '+3.1%', up: true },
    { label: 'Disease Reduction Rate', value: '18.4%', change: '+2.3%', up: true },
    { label: 'Research Output', value: '342', change: '+15%', up: true },
    { label: 'Data Quality Score', value: '94.2', change: '+1.8', up: true },
  ];

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Analytics Dashboard</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Advanced data analytics and visualization</p>
        </div>
        <div className="flex gap-3">
          <div className="flex rounded-xl border overflow-hidden">
            {['3m', '6m', '12m', 'All'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 text-sm font-medium transition-all ${
                  period === p
                    ? 'text-white'
                    : darkMode ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-white text-gray-600'
                }`}
                style={period === p ? { background: primaryColor } : {}}
              >
                {p}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 text-white px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          >
            <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{kpi.label}</p>
            <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-1`}>{kpi.value}</div>
            <div className={`flex items-center gap-1 text-xs ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>
              {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {kpi.change} vs last period
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Disease Trends */}
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-base mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>NTD Case Trends (2024)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trends}>
              <defs>
                {['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6'].map((color, i) => (
                  <linearGradient key={i} id={`grad${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
              <Legend iconSize={8} />
              <Area type="monotone" dataKey="schistosomiasis" stroke="#0ea5e9" fill="url(#grad0)" strokeWidth={2} name="Schistosomiasis" />
              <Area type="monotone" dataKey="trachoma" stroke="#10b981" fill="url(#grad1)" strokeWidth={2} name="Trachoma" />
              <Area type="monotone" dataKey="onchocerciasis" stroke="#f59e0b" fill="url(#grad2)" strokeWidth={2} name="Onchocerciasis" />
              <Area type="monotone" dataKey="lf" stroke="#8b5cf6" fill="url(#grad3)" strokeWidth={2} name="LF" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Research Output */}
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-base mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Research Output</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={researchOutput} barSize={8} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
              <Legend iconSize={8} />
              <Bar dataKey="publications" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Publications" />
              <Bar dataKey="datasets" fill="#10b981" radius={[4, 4, 0, 0]} name="Datasets" />
              <Bar dataKey="reports" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Reports" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Treatment Coverage */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-base mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Treatment Coverage by Country</h3>
          <div className="space-y-4">
            {treatment.map((t, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className={`w-24 text-sm flex-shrink-0 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.country}</span>
                <div className="flex-1">
                  <div className={`h-2.5 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${t.coverage}%`,
                        background: t.coverage >= t.target ? '#10b981' : '#f59e0b'
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 w-20 justify-end">
                  <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{t.coverage}%</span>
                  <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>/{t.target}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Age Distribution Pie */}
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-base mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Age Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={ageData} dataKey="cases" nameKey="age" cx="50%" cy="50%" outerRadius={65} paddingAngle={2}>
                {ageData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-3">
            {ageData.slice(0, 4).map((d, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{d.age}: {d.cases.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Geographic Spread Table */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>Geographic Spread Analysis</h3>
          <button className={`text-sm border px-3 py-1.5 rounded-lg ${darkMode ? 'border-slate-600 text-slate-300' : 'border-gray-200 text-gray-600'}`}>
            <Filter className="w-3.5 h-3.5 inline mr-1" /> Filter
          </button>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={regional} barSize={32} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
            <XAxis dataKey="region" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
            <Legend />
            <Bar dataKey="cases" fill={primaryColor} radius={[4, 4, 0, 0]} name="Total Cases" />
            <Bar dataKey="treated" fill="#10b981" radius={[4, 4, 0, 0]} name="Treated" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
