import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Search, Filter, MoreVertical, Mail, Phone, Shield, ChevronDown } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { toast } from 'sonner';

const roles = ['All Roles', 'admin', 'researcher', 'analyst', 'viewer'];

const mockUsers = [
  { id: 1, name: 'Dr. Amina Okonkwo', email: 'amina@org.com', phone: '+234 801 234 5678', role: 'admin', jobTitle: 'Lead Epidemiologist', status: 'active', lastSeen: '2 min ago', avatar: 'AO', color: '#0ea5e9' },
  { id: 2, name: 'Dr. James Mwangi', email: 'james@org.com', phone: '+254 712 345 678', role: 'researcher', jobTitle: 'Research Director', status: 'active', lastSeen: '15 min ago', avatar: 'JM', color: '#10b981' },
  { id: 3, name: 'Sarah Chen', email: 'sarah@org.com', phone: '+1 555 234 5678', role: 'analyst', jobTitle: 'Data Analyst', status: 'active', lastSeen: '1 hr ago', avatar: 'SC', color: '#f59e0b' },
  { id: 4, name: 'Dr. Kwame Asante', email: 'kwame@org.com', phone: '+233 201 234 567', role: 'researcher', jobTitle: 'Field Coordinator', status: 'inactive', lastSeen: '2 days ago', avatar: 'KA', color: '#8b5cf6' },
  { id: 5, name: 'Priya Sharma', email: 'priya@org.com', phone: '+91 98765 43210', role: 'analyst', jobTitle: 'Biostatistician', status: 'active', lastSeen: '30 min ago', avatar: 'PS', color: '#ec4899' },
];

const roleColors = {
  admin: { bg: 'bg-red-100', text: 'text-red-700' },
  researcher: { bg: 'bg-blue-100', text: 'text-blue-700' },
  analyst: { bg: 'bg-violet-100', text: 'text-violet-700' },
  viewer: { bg: 'bg-gray-100', text: 'text-gray-600' },
};

export default function UsersPage() {
  const { tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('viewer');
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const filtered = mockUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = selectedRole === 'All Roles' || u.role === selectedRole;
    return matchSearch && matchRole;
  });

  const handleInvite = () => {
    if (!inviteEmail) return;
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteEmail('');
    setShowInvite(false);
  };

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Team Users</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Manage your organization's users and access roles</p>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="flex items-center gap-2 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
        >
          <Plus className="w-4 h-4" /> Invite User
        </button>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-md rounded-2xl p-6 ${darkMode ? 'bg-slate-800' : 'bg-white'} shadow-2xl`}
          >
            <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Invite Team Member</h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Email Address</label>
                <input
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  type="email"
                  placeholder="colleague@organization.org"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 ${darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                >
                  <option value="viewer">Viewer</option>
                  <option value="analyst">Analyst</option>
                  <option value="researcher">Researcher</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowInvite(false)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium ${darkMode ? 'border-slate-600 text-slate-300' : 'border-gray-200 text-gray-600'}`}>Cancel</button>
              <button onClick={handleInvite} className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: primaryColor }}>Send Invitation</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: mockUsers.length, color: primaryColor },
          { label: 'Active Users', value: mockUsers.filter(u => u.status === 'active').length, color: '#10b981' },
          { label: 'Admins', value: mockUsers.filter(u => u.role === 'admin').length, color: '#f59e0b' },
          { label: 'User Limit', value: `${mockUsers.length}/5`, color: '#8b5cf6' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <p className={`text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{stat.label}</p>
            <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className={`flex items-center gap-3 p-4 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} flex-wrap`}>
        <div className={`flex items-center gap-2 flex-1 min-w-48 px-3 py-2 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-200'}`}>
          <Search className="w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`flex-1 text-sm outline-none bg-transparent ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
            placeholder="Search users..."
          />
        </div>
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className={`px-3 py-2 rounded-xl border text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
        >
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      {/* Users Table */}
      <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
        <table className="w-full">
          <thead>
            <tr className={`border-b ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'}`}>
              {['User', 'Email', 'Role', 'Job Title', 'Status', 'Last Seen', ''].map((h) => (
                <th key={h} className={`text-left p-4 text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`border-b last:border-0 ${darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-gray-50 hover:bg-gray-50'} transition-colors`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: `linear-gradient(135deg, ${user.color}, ${user.color}cc)` }}>
                      {user.avatar}
                    </div>
                    <span className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{user.name}</span>
                  </div>
                </td>
                <td className={`p-4 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{user.email}</td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold capitalize ${roleColors[user.role]?.bg} ${roleColors[user.role]?.text}`}>
                    {user.role}
                  </span>
                </td>
                <td className={`p-4 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{user.jobTitle}</td>
                <td className="p-4">
                  <span className={`flex items-center gap-1.5 text-xs font-medium w-fit ${user.status === 'active' ? 'text-emerald-600' : 'text-gray-400'}`}>
                    <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-400' : 'bg-gray-300'}`} />
                    {user.status}
                  </span>
                </td>
                <td className={`p-4 text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{user.lastSeen}</td>
                <td className="p-4">
                  <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-gray-100'} transition-colors`}>
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
