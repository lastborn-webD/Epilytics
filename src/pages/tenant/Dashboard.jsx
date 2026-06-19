import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Activity, TrendingUp, TrendingDown, Users, FileText, Brain, Plus,
  ArrowUpRight, ArrowRight, Map, Shield, Microscope, Database,
  Calendar, Clock, CheckCircle, AlertCircle, BarChart3
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { surveillanceData, projectService } from '../../services/mockData';

const StatCard = ({ title, value, change, positive, icon: Icon, color, darkMode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`p-6 rounded-2xl border transition-all hover:shadow-lg cursor-default ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center`} style={{ background: `${color}20` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div className="flex items-center gap-1">
        {positive ? <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> : <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
        <span className={`text-xs font-semibold ${positive ? 'text-emerald-600' : 'text-red-600'}`}>{change}</span>
      </div>
    </div>
    <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{value}</div>
    <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{title}</div>
  </motion.div>
);

export default function Dashboard() {
  const { user, tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [projects, setProjects] = useState([]);
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const trends = surveillanceData.getDiseaseTrends();
  const ageData = surveillanceData.getAgeDistribution();
  const genderData = surveillanceData.getGenderDistribution();
  const treatmentData = surveillanceData.getTreatmentCoverage();

  useEffect(() => {
    projectService.getProjects(tenant?.tenantId).then(setProjects).catch(console.error);
  }, [tenant]);

  const stats = [
    { title: 'Total Cases Monitored', value: '12,847', change: '+8.2%', positive: true, icon: Activity, color: primaryColor },
    { title: 'Treatment Coverage', value: '74.3%', change: '+3.1%', positive: true, icon: Shield, color: '#10b981' },
    { title: 'Active Research Projects', value: projects.filter(p => p.status === 'active').length || 2, change: '+1', positive: true, icon: Microscope, color: '#8b5cf6' },
    { title: 'AI Queries This Month', value: '284', change: '+42%', positive: true, icon: Brain, color: '#f59e0b' },
  ];

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            {tenant?.branding?.welcomeMessage || `Welcome back, ${user?.firstName}!`}
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'} mt-1`}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/research"
            className="flex items-center gap-2 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
          >
            <Plus className="w-4 h-4" /> New Project
          </Link>
          <button className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            Import Data
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} darkMode={darkMode} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Disease Trends */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>NTD Disease Trends</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Monthly case counts across diseases</p>
            </div>
            <select className={`text-sm border rounded-lg px-3 py-1.5 ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
              <option>Last 12 months</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trends}>
              <defs>
                <linearGradient id="colorSch" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={primaryColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={primaryColor} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#94a3b8' }} />
              <Tooltip
                contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
                labelStyle={{ color: darkMode ? '#e2e8f0' : '#1e293b', fontWeight: 600 }}
              />
              <Legend />
              <Area type="monotone" dataKey="schistosomiasis" stroke={primaryColor} fill="url(#colorSch)" strokeWidth={2} name="Schistosomiasis" />
              <Area type="monotone" dataKey="trachoma" stroke="#10b981" fill="url(#colorTr)" strokeWidth={2} name="Trachoma" />
              <Area type="monotone" dataKey="onchocerciasis" stroke="#f59e0b" fill="transparent" strokeWidth={2} name="Onchocerciasis" />
              <Area type="monotone" dataKey="lf" stroke="#8b5cf6" fill="transparent" strokeWidth={2} name="Lymphatic Filariasis" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Gender Distribution */}
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h3 className={`font-bold text-lg mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Gender Distribution</h3>
          <p className={`text-sm mb-5 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Reported cases by gender</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" paddingAngle={5}>
                {genderData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {genderData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{item.name}</span>
                </div>
                <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Treatment Coverage */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Treatment Coverage by Country</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>MDA program coverage vs. targets</p>
            </div>
            <Link to="/analytics" className="text-sm font-medium text-sky-500 flex items-center gap-1 hover:text-sky-600">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={treatmentData} barSize={12} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#f1f5f9'} />
              <XAxis dataKey="country" tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#94a3b8' : '#94a3b8' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: darkMode ? '#1e293b' : '#fff', border: 'none', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
              />
              <Bar dataKey="coverage" fill={primaryColor} radius={[4, 4, 0, 0]} name="Coverage %" />
              <Bar dataKey="target" fill={darkMode ? '#334155' : '#e2e8f0'} radius={[4, 4, 0, 0]} name="Target %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Active Projects */}
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Active Projects</h3>
            <Link to="/research" className="text-xs font-medium text-sky-500">+ New</Link>
          </div>
          <div className="space-y-3">
            {projects.slice(0, 3).map((project, i) => (
              <div key={i} className={`p-3 rounded-xl border ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-100 hover:bg-gray-50'} transition-colors cursor-pointer`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className={`text-sm font-semibold leading-tight ${darkMode ? 'text-white' : 'text-gray-800'}`}>{project.title}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 font-medium ${
                    project.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                    project.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{project.status}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`flex-1 h-1.5 rounded-full ${darkMode ? 'bg-slate-600' : 'bg-gray-200'}`}>
                    <div className="h-full rounded-full" style={{ width: `${project.progress}%`, background: primaryColor }} />
                  </div>
                  <span className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{project.progress}%</span>
                </div>
              </div>
            ))}
            <Link to="/research" className={`block text-center text-sm font-medium py-2 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'} transition-colors`}>
              View All Projects <ArrowRight className="w-3 h-3 inline ml-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Team Activity</h3>
          <Link to="/collaboration" className="text-sm font-medium text-sky-500">View All</Link>
        </div>
        <div className="space-y-3">
          {[
            { user: 'Dr. Amina O.', action: 'uploaded new dataset', target: 'Schistosomiasis Q4 Data.xlsx', time: '5 min ago', icon: Database, color: '#0ea5e9' },
            { user: 'Dr. James M.', action: 'generated AI report on', target: 'Trachoma Elimination Progress', time: '32 min ago', icon: Brain, color: '#8b5cf6' },
            { user: 'Sarah Chen', action: 'completed project', target: 'LF MDA Coverage Analysis', time: '2 hrs ago', icon: CheckCircle, color: '#10b981' },
            { user: 'Dr. Kwame A.', action: 'added intervention tracking for', target: 'Onchocerciasis Zone 3', time: '4 hrs ago', icon: Activity, color: '#f59e0b' },
          ].map((act, i) => (
            <div key={i} className={`flex items-center gap-4 p-3 rounded-xl ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} transition-colors`}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${act.color}20` }}>
                <act.icon className="w-4 h-4" style={{ color: act.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${darkMode ? 'text-slate-200' : 'text-gray-700'}`}>
                  <span className="font-semibold">{act.user}</span> {act.action}{' '}
                  <span className="font-medium" style={{ color: act.color }}>{act.target}</span>
                </p>
              </div>
              <span className={`text-xs flex-shrink-0 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{act.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
