import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Filter, Download, Clock, User, Activity } from 'lucide-react';
import { auditService } from '../../services/mockData';

const actionColors = {
  TENANT_REGISTERED: { bg: 'bg-sky-500/20', text: 'text-sky-400' },
  TENANT_APPROVED: { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
  USER_LOGIN: { bg: 'bg-slate-500/20', text: 'text-slate-400' },
  REPORT_GENERATED: { bg: 'bg-violet-500/20', text: 'text-violet-400' },
  AI_QUERY: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
  SUBSCRIPTION_UPGRADED: { bg: 'bg-green-500/20', text: 'text-green-400' },
};

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    auditService.getLogs().then((data) => {
      setLogs(data);
      setLoading(false);
    });
  }, []);

  const filtered = logs.filter((l) =>
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>Audit Logs</h1>
          <p className="text-slate-400 text-sm mt-1">Complete platform activity audit trail</p>
        </div>
        <button className="flex items-center gap-2 text-sm text-white px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 transition-colors">
          <Download className="w-4 h-4" /> Export Logs
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none text-slate-200 placeholder-slate-500"
            placeholder="Search logs..."
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 text-sm">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Logs Table */}
      <div className="rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700">
          <p className="text-white font-semibold">Activity Log</p>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-6 h-6 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="divide-y divide-slate-700">
            {filtered.map((log, i) => {
              const colors = actionColors[log.action] || { bg: 'bg-slate-500/20', text: 'text-slate-400' };
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-4 p-4 hover:bg-slate-700/50 transition-colors"
                >
                  <div className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${colors.bg} ${colors.text}`}>
                    {log.action.replace(/_/g, ' ')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-300 text-sm truncate">{log.details}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 flex-shrink-0">
                    <User className="w-3 h-3" />
                    <span>{log.userId?.slice(0, 8)}...</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 flex-shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
