import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText, Download, Plus, Search, Filter, Calendar,
  BarChart3, ArrowUpRight, Clock, CheckCircle, Loader, Eye,
  ChevronRight, TrendingUp, TrendingDown
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { reportService } from '../../services/mockData';
import { toast } from 'sonner';

const reportTypes = ['All Types', 'Surveillance', 'Annual', 'Quarterly', 'Analysis', 'Policy'];

const kpis = [
  { label: 'Report Completion Rate', value: '87%', change: '+4.5% vs last month', up: true },
  { label: 'Download Rate', value: '64%', change: '+12% vs last month', up: true },
  { label: 'On-Time Generation', value: '91%', change: '+7.5% vs last month', up: true },
  { label: 'Usage Growth', value: '+18%', change: '+3% vs last month', up: true },
];

const categories = [
  { icon: FileText, label: 'Surveillance Reports', count: 12, color: '#0ea5e9' },
  { icon: BarChart3, label: 'Analysis Reports', count: 8, color: '#8b5cf6' },
  { icon: Calendar, label: 'Quarterly Reports', count: 15, color: '#10b981' },
  { icon: TrendingUp, label: 'Annual Reports', count: 5, color: '#f59e0b' },
];

const quickActions = [
  { icon: FileText, label: 'Request Statement', desc: 'Generate custom data report' },
  { icon: Download, label: 'Download Tax Forms', desc: 'Export in multiple formats' },
  { icon: Calendar, label: 'Schedule Report', desc: 'Auto-generate on schedule' },
];

export default function Reports() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [generating, setGenerating] = useState(false);
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  useEffect(() => {
    reportService.getReports(tenant?.tenantId).then((data) => {
      setReports(data);
      setLoading(false);
    });
  }, [tenant]);

  const filtered = reports.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchType = selectedType === 'All Types' || r.type === selectedType;
    return matchSearch && matchType;
  });

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 2000));
    const newReport = {
      id: Date.now(),
      tenantId: tenant?.tenantId,
      title: `Custom NTD Report - ${new Date().toLocaleDateString()}`,
      type: 'Analysis',
      status: 'ready',
      size: '1.8 MB',
      createdAt: new Date().toISOString(),
    };
    setReports((prev) => [newReport, ...prev]);
    setGenerating(false);
    toast.success('Report generated successfully!');
  };

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Reports</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Access and download all your research reports and statements</p>
        </div>
        <div className="flex gap-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <Search className="w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`text-sm outline-none bg-transparent ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
              placeholder="Search reports..."
            />
          </div>
          <button className="flex items-center gap-2 text-white px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
            <Plus className="w-4 h-4" /> Move Money
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}
          >
            <p className={`text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{kpi.label}</p>
            <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</div>
            <div className={`flex items-center gap-1 text-xs ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>
              {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {kpi.change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Reports List */}
        <div className={`lg:col-span-2 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          {/* Filters */}
          <div className={`flex items-center gap-3 p-4 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'} flex-wrap`}>
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm ${darkMode ? 'border-slate-600 text-slate-300' : 'border-gray-200 text-gray-600'}`}>
              <Calendar className="w-3.5 h-3.5" /> Last 30 days
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className={`px-3 py-2 rounded-lg border text-sm outline-none ${darkMode ? 'bg-slate-800 border-slate-600 text-slate-300' : 'bg-white border-gray-200 text-gray-600'}`}
            >
              {reportTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
            <button className="flex items-center gap-2 ml-auto text-white px-4 py-2 rounded-lg text-sm font-semibold" style={{ background: primaryColor }}>
              <Download className="w-3.5 h-3.5" /> Export All
            </button>
          </div>

          <div className="p-4">
            <p className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Available Reports</p>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-6 h-6 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map((report, i) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-sm ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-100 hover:bg-gray-50'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-slate-700' : 'bg-sky-50'}`}>
                      <FileText className="w-5 h-5 text-sky-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{report.title}</p>
                      <div className={`flex items-center gap-2 text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                        <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{report.type}</span>
                        {report.size && <><span>•</span><span>{report.size}</span></>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {report.status === 'ready' ? (
                        <>
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Ready</span>
                          <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-gray-100'} transition-colors`}>
                            <Download className="w-4 h-4 text-sky-500" />
                          </button>
                        </>
                      ) : (
                        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                          <Loader className="w-3 h-3 animate-spin" /> Generating
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
            <button className={`mt-3 w-full text-center text-sm font-medium text-sky-500 hover:text-sky-600 flex items-center justify-center gap-1 py-2`}>
              View All Reports <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Generate Custom Report */}
          <div className="m-4 p-5 rounded-2xl text-white" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-base mb-1">Generate Custom Report</p>
                <p className="text-sky-100 text-sm">Create a personalized report with specific date ranges and categories.</p>
                <button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="mt-3 bg-white text-sky-600 font-semibold px-5 py-2 rounded-xl text-sm hover:bg-sky-50 transition-colors flex items-center gap-2 disabled:opacity-70"
                >
                  {generating ? <><div className="w-3.5 h-3.5 border-2 border-sky-600/30 border-t-sky-600 rounded-full animate-spin" /> Generating...</> : 'Create Report'}
                </button>
              </div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0`} style={{ background: 'rgba(255,255,255,0.15)' }}>
                <FileText className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar panels */}
        <div className="space-y-4">
          {/* Categories */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <p className={`font-bold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Report Categories</p>
            <div className="space-y-2">
              {categories.map((cat, i) => (
                <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${cat.color}20` }}>
                    <cat.icon className="w-5 h-5" style={{ color: cat.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{cat.label}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{cat.count} reports</p>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <p className={`font-bold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Actions</p>
            <div className="space-y-2">
              {quickActions.map((a, i) => (
                <button key={i} className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} text-left`}>
                  <a.icon className={`w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`} />
                  <span className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-700'}`}>{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <p className={`font-bold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Activity</p>
            <div className="space-y-3">
              {[
                { text: 'Report Downloaded', time: '2 hours ago', dot: 'bg-emerald-500' },
                { text: 'Statement Generated', time: '5 hours ago', dot: 'bg-sky-500' },
                { text: 'Custom Report Queued', time: '1 day ago', dot: 'bg-amber-500' },
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${a.dot}`} />
                  <div>
                    <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{a.text}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
