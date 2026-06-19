import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from 'recharts';
import { Activity, TrendingDown, Users, MapPin, AlertTriangle, CheckCircle, Filter } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { surveillanceData } from '../../services/mockData';

const diseases = [
  { id: 'all', label: 'All NTDs' },
  { id: 'schistosomiasis', label: 'Schistosomiasis', color: '#0ea5e9' },
  { id: 'trachoma', label: 'Trachoma', color: '#10b981' },
  { id: 'onchocerciasis', label: 'Onchocerciasis', color: '#f59e0b' },
  { id: 'lf', label: 'Lymphatic Filariasis', color: '#8b5cf6' },
];

export default function Surveillance() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [selectedDisease, setSelectedDisease] = useState('all');
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const trends = surveillanceData.getDiseaseTrends();
  const regional = surveillanceData.getRegionalData();
  const ageData = surveillanceData.getAgeDistribution();

  const radarData = [
    { region: 'West Africa', cases: 85 },
    { region: 'East Africa', cases: 72 },
    { region: 'Central Africa', cases: 95 },
    { region: 'South Africa', cases: 30 },
    { region: 'North Africa', cases: 25 },
  ];

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>NTD Surveillance</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Real-time monitoring of Neglected Tropical Diseases</p>
        </div>
        <div className="flex gap-3">
          <button className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 text-white px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
            Export Report
          </button>
        </div>
      </div>

      {/* Disease filters */}
      <div className="flex gap-2 flex-wrap">
        {diseases.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedDisease(d.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
              selectedDisease === d.id
                ? 'text-white border-transparent shadow-lg'
                : darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
            style={selectedDisease === d.id ? { background: d.color || primaryColor } : {}}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Disease Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: 'Schistosomiasis', cases: 4200, trend: '-12%', coverage: 74, color: '#0ea5e9', status: 'monitoring' },
          { name: 'Trachoma', cases: 1300, trend: '-22%', coverage: 82, color: '#10b981', status: 'improving' },
          { name: 'Onchocerciasis', cases: 1150, trend: '-8%', coverage: 68, color: '#f59e0b', status: 'monitoring' },
          { name: 'Lymphatic Filariasis', cases: 1600, trend: '-18%', coverage: 71, color: '#8b5cf6', status: 'improving' },
        ].map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} hover:shadow-lg transition-all cursor-default`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${d.color}20` }}>
                <Activity className="w-4 h-4" style={{ color: d.color }} />
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${d.status === 'improving' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {d.status}
              </span>
            </div>
            <h3 className={`font-bold text-sm mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{d.name}</h3>
            <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{d.cases.toLocaleString()}</div>
            <div className="flex items-center gap-1 mb-3">
              <TrendingDown className="w-3 h-3 text-emerald-500" />
              <span className="text-xs text-emerald-600 font-semibold">{d.trend} this year</span>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className={darkMode ? 'text-slate-400' : 'text-gray-500'}>Treatment Coverage</span>
                <span className="font-semibold" style={{ color: d.color }}>{d.coverage}%</span>
              </div>
              <div className={`h-1.5 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                <div className="h-full rounded-full transition-all" style={{ width: `${d.coverage}%`, background: d.color }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Trends Chart */}
        <div className={`lg:col-span-3 p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-lg mb-5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Disease Trend Analysis</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
              <Legend />
              <Line type="monotone" dataKey="schistosomiasis" stroke="#0ea5e9" strokeWidth={2} dot={false} name="Schistosomiasis" />
              <Line type="monotone" dataKey="trachoma" stroke="#10b981" strokeWidth={2} dot={false} name="Trachoma" />
              <Line type="monotone" dataKey="onchocerciasis" stroke="#f59e0b" strokeWidth={2} dot={false} name="Onchocerciasis" />
              <Line type="monotone" dataKey="lf" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Lymphatic Filariasis" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Age Distribution */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-lg mb-5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Age Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ageData} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis type="category" dataKey="age" tick={{ fontSize: 10, fill: '#94a3b8' }} width={35} />
              <Tooltip contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12 }} />
              <Bar dataKey="cases" fill={primaryColor} radius={[0, 4, 4, 0]} name="Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Table */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Regional Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                {['Region', 'Total Cases', 'Treated', 'Coverage', 'Status'].map((h) => (
                  <th key={h} className={`pb-3 text-left text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {regional.map((r, i) => (
                <tr key={i} className={`${darkMode ? 'divide-slate-700' : ''}`}>
                  <td className={`py-3 font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-sky-500" />
                      {r.region}
                    </div>
                  </td>
                  <td className={`py-3 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{r.cases.toLocaleString()}</td>
                  <td className={`py-3 text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{r.treated.toLocaleString()}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className={`flex-1 h-2 rounded-full max-w-24 ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${r.coverage}%`,
                            background: r.coverage >= 80 ? '#10b981' : r.coverage >= 60 ? '#f59e0b' : '#ef4444'
                          }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-700'}`}>{r.coverage}%</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      r.coverage >= 80 ? 'bg-emerald-100 text-emerald-700' :
                      r.coverage >= 60 ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {r.coverage >= 80 ? '✓ On Track' : r.coverage >= 60 ? '⚠ Needs Attention' : '✗ Critical'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
