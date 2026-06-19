import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare, Users, Bell, Activity, Plus, Send, Search,
  ThumbsUp, Reply, Paperclip, AtSign, Hash, Smile
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';

const teamMembers = [
  { name: 'Dr. Amina Okonkwo', role: 'Lead Epidemiologist', avatar: 'AO', status: 'online', color: '#0ea5e9' },
  { name: 'Dr. James Mwangi', role: 'Research Director', avatar: 'JM', status: 'online', color: '#10b981' },
  { name: 'Sarah Chen', role: 'Data Analyst', avatar: 'SC', status: 'away', color: '#f59e0b' },
  { name: 'Dr. Kwame Asante', role: 'Field Coordinator', avatar: 'KA', status: 'offline', color: '#8b5cf6' },
  { name: 'Priya Sharma', role: 'Biostatistician', avatar: 'PS', status: 'online', color: '#ec4899' },
];

const feedItems = [
  {
    user: { name: 'Dr. Amina Okonkwo', avatar: 'AO', color: '#0ea5e9' },
    action: 'uploaded a new dataset',
    target: 'Schistosomiasis_Q4_2024.xlsx',
    time: '5 minutes ago',
    type: 'upload',
    comments: 2,
    likes: 4,
  },
  {
    user: { name: 'Dr. James Mwangi', avatar: 'JM', color: '#10b981' },
    action: 'generated an AI analysis on',
    target: 'Trachoma Elimination Progress Report',
    time: '32 minutes ago',
    type: 'ai',
    comments: 5,
    likes: 8,
    note: 'The AI analysis shows significant progress in the Southern districts. Coverage has improved by 23% compared to Q3.',
  },
  {
    user: { name: 'Sarah Chen', avatar: 'SC', color: '#f59e0b' },
    action: 'completed project milestone for',
    target: 'LF MDA Coverage Analysis',
    time: '2 hours ago',
    type: 'milestone',
    comments: 3,
    likes: 6,
  },
  {
    user: { name: 'Dr. Kwame Asante', avatar: 'KA', color: '#8b5cf6' },
    action: 'added field observations to',
    target: 'Onchocerciasis Zone 3 Monitoring',
    time: '4 hours ago',
    type: 'note',
    comments: 1,
    likes: 3,
    note: 'Field teams have confirmed increased treatment uptake in the northern communities following the community health worker training.',
  },
  {
    user: { name: 'Priya Sharma', avatar: 'PS', color: '#ec4899' },
    action: 'published statistical findings for',
    target: 'Q3 NTD Prevalence Analysis',
    time: '1 day ago',
    type: 'publication',
    comments: 7,
    likes: 15,
  },
];

const icons = {
  upload: '📤',
  ai: '🤖',
  milestone: '🏆',
  note: '📝',
  publication: '📄',
};

export default function Collaboration() {
  const { user, tenant } = useAuthStore();
  const { darkMode } = useAppStore();
  const [comment, setComment] = useState('');
  const [likedItems, setLikedItems] = useState(new Set());
  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const toggleLike = (i) => {
    setLikedItems((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Collaboration Hub</h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Team activity, communications, and workspace collaboration</p>
        </div>
        <button
          className="flex items-center gap-2 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${tenant?.branding?.secondaryColor || '#0284c7'})` }}
        >
          <Plus className="w-4 h-4" /> Add Member
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Activity Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-5 h-5 text-sky-500" />
              <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Team Activity Feed</h3>
            </div>

            <div className="space-y-4">
              {feedItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-4 rounded-xl border ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${item.user.color}, ${item.user.color}cc)` }}
                    >
                      {item.user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.user.name}</span>
                        <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{item.action}</span>
                        <span className="text-sm font-semibold" style={{ color: item.user.color }}>{item.target}</span>
                        <span className="text-xs ml-auto" style={{ color: item.user.color }}>{icons[item.type]}</span>
                      </div>

                      {item.note && (
                        <div className={`mt-2 p-3 rounded-xl text-sm ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-gray-50 text-gray-600'}`}>
                          {item.note}
                        </div>
                      )}

                      <div className="flex items-center gap-4 mt-3">
                        <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{item.time}</span>
                        <button
                          onClick={() => toggleLike(i)}
                          className={`flex items-center gap-1.5 text-xs ${likedItems.has(i) ? 'text-sky-500' : darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'} transition-colors`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          {item.likes + (likedItems.has(i) ? 1 : 0)}
                        </button>
                        <button className={`flex items-center gap-1.5 text-xs ${darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'} transition-colors`}>
                          <Reply className="w-3.5 h-3.5" />
                          {item.comments}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Comment Input */}
            <div className={`mt-4 flex items-center gap-3 p-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-gray-50 border-gray-200'}`}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                {user?.firstName?.[0]}
              </div>
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment or update..."
                className={`flex-1 bg-transparent text-sm outline-none ${darkMode ? 'text-white placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
              />
              <div className="flex items-center gap-2">
                <button className={`${darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                  <Paperclip className="w-4 h-4" />
                </button>
                <button className={`${darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                  <AtSign className="w-4 h-4" />
                </button>
                <button
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white"
                  style={{ background: primaryColor }}
                  onClick={() => setComment('')}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Team Members */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Team ({teamMembers.length})</h3>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs ${darkMode ? 'bg-slate-700' : 'bg-gray-100'}`}>
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className={darkMode ? 'text-slate-300' : 'text-gray-600'}>
                  {teamMembers.filter((m) => m.status === 'online').length} Online
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {teamMembers.map((member, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}cc)` }}
                    >
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 ${darkMode ? 'border-slate-800' : 'border-white'} ${
                      member.status === 'online' ? 'bg-emerald-400' :
                      member.status === 'away' ? 'bg-amber-400' : 'bg-gray-300'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{member.name}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{member.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'} transition-colors`}>
              <Plus className="w-4 h-4" /> Invite Member
            </button>
          </div>

          {/* Notifications */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
            <div className="space-y-3">
              {[
                { text: 'New dataset uploaded by Dr. Amina', time: '5m', dot: 'bg-sky-500', read: false },
                { text: 'AI report ready: Trachoma Analysis', time: '1h', dot: 'bg-emerald-500', read: false },
                { text: 'Dr. James commented on your note', time: '2h', dot: 'bg-violet-500', read: true },
                { text: 'Project milestone reached: 67%', time: '4h', dot: 'bg-amber-500', read: true },
              ].map((n, i) => (
                <div key={i} className={`flex items-start gap-3 p-2 rounded-xl ${!n.read ? (darkMode ? 'bg-slate-700' : 'bg-sky-50') : ''}`}>
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`} />
                  <div className="flex-1">
                    <p className={`text-xs font-medium ${darkMode ? 'text-slate-200' : 'text-gray-700'}`}>{n.text}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{n.time} ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Channels */}
          <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Channels</h3>
            <div className="space-y-2">
              {[
                { name: 'general', unread: 0 },
                { name: 'surveillance-data', unread: 3 },
                { name: 'ai-insights', unread: 1 },
                { name: 'field-reports', unread: 0 },
                { name: 'publications', unread: 2 },
              ].map((ch, i) => (
                <button key={i} className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left ${darkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-50 text-gray-600'} transition-colors`}>
                  <Hash className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-sm flex-1">{ch.name}</span>
                  {ch.unread > 0 && (
                    <span className="text-xs font-bold text-white px-1.5 py-0.5 rounded-full" style={{ background: primaryColor }}>
                      {ch.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
