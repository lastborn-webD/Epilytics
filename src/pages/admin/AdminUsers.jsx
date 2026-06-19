import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Building2, Shield } from 'lucide-react';
import { userService } from '../../services/mockData';

const roleColors = {
  admin: { bg: 'bg-red-500/20', text: 'text-red-400' },
  researcher: { bg: 'bg-sky-500/20', text: 'text-sky-400' },
  analyst: { bg: 'bg-violet-500/20', text: 'text-violet-400' },
  viewer: { bg: 'bg-slate-500/20', text: 'text-slate-400' },
};

// Sample data (augmented)
const sampleUsers = [
  { uid: '1', firstName: 'Dr. Amina', lastName: 'Okonkwo', email: 'amina@who.int', role: 'admin', jobTitle: 'Lead Epidemiologist', tenantId: 'tenant-who-001' },
  { uid: '2', firstName: 'Dr. James', lastName: 'Mwangi', email: 'james@who.int', role: 'researcher', jobTitle: 'Research Director', tenantId: 'tenant-who-001' },
  { uid: '3', firstName: 'Sarah', lastName: 'Chen', email: 'sarah@moh.gov.ng', role: 'analyst', jobTitle: 'Data Analyst', tenantId: 'tenant-moh-002' },
  { uid: '4', firstName: 'Dr. Kwame', lastName: 'Asante', email: 'kwame@moh.gov.ng', role: 'researcher', jobTitle: 'Field Coordinator', tenantId: 'tenant-moh-002' },
  { uid: '5', firstName: 'Priya', lastName: 'Sharma', email: 'priya@who.int', role: 'analyst', jobTitle: 'Biostatistician', tenantId: 'tenant-who-001' },
];

export default function AdminUsers() {
  const [users, setUsers] = useState(sampleUsers);
  const [search, setSearch] = useState('');

  const filtered = users.filter((u) =>
    `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>Platform Users</h1>
        <p className="text-slate-400 text-sm mt-1">All users across all tenant organizations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: users.length + 58, color: '#0ea5e9' },
          { label: 'Admins', value: users.filter(u => u.role === 'admin').length + 3, color: '#ef4444' },
          { label: 'Researchers', value: users.filter(u => u.role === 'researcher').length + 22, color: '#10b981' },
          { label: 'Analysts', value: users.filter(u => u.role === 'analyst').length + 18, color: '#8b5cf6' },
        ].map((s, i) => (
          <div key={i} className="p-4 rounded-2xl bg-slate-800 border border-slate-700">
            <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-slate-400 text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 max-w-sm">
        <Search className="w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-sm outline-none text-slate-200 placeholder-slate-500"
          placeholder="Search users..."
        />
      </div>

      {/* Users Table */}
      <div className="rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-900/50">
              {['User', 'Email', 'Role', 'Job Title', 'Organization'].map((h) => (
                <th key={h} className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => {
              const rc = roleColors[user.role] || roleColors.viewer;
              return (
                <motion.tr
                  key={user.uid}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-slate-700 last:border-0 hover:bg-slate-700/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                        {user.firstName[0]}
                      </div>
                      <span className="font-semibold text-white text-sm">{user.firstName} {user.lastName}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-400 text-sm">{user.email}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${rc.bg} ${rc.text}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400 text-sm">{user.jobTitle}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-slate-400 text-xs">{user.tenantId?.slice(0, 10)}...</span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
