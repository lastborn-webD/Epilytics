import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Activity, FlaskConical, Brain, BarChart3,
  FileText, Users, MessageSquare, CreditCard, Settings,
  Menu, X, Bell, Search, LogOut, ChevronDown, Moon, Sun,
  Shield, Zap, Globe
} from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import SubscriptionBanner from './SubscriptionBanner';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'surveillance', label: 'Surveillance', icon: Activity, path: '/surveillance' },
  { id: 'research', label: 'Research Workspace', icon: FlaskConical, path: '/research' },
  { id: 'ai', label: 'AI Assistant', icon: Brain, path: '/ai-assistant' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { id: 'reports', label: 'Reports', icon: FileText, path: '/reports' },
  { id: 'collaboration', label: 'Collaboration', icon: MessageSquare, path: '/collaboration' },
  { id: 'users', label: 'Users', icon: Users, path: '/users' },
  { id: 'subscription', label: 'Subscription', icon: CreditCard, path: '/subscription' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export default function TenantLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { user, tenant, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();

  const branding = tenant?.branding || {};
  const primaryColor = branding.primaryColor || '#0ea5e9';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen || window.innerWidth >= 1024 ? 0 : -280 }}
        className={`fixed lg:relative lg:translate-x-0 z-50 lg:z-auto flex flex-col w-64 h-full ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'} border-r shadow-lg lg:shadow-none transition-all`}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-5 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${branding.secondaryColor || '#0284c7'})` }}>
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <span className="text-base font-bold truncate block" style={{ fontFamily: 'Plus Jakarta Sans', color: darkMode ? 'white' : '#0f172a' }}>
              Epil<span style={{ color: primaryColor }}>ytics</span>
            </span>
            <span className={`text-xs truncate block ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{tenant?.name || 'Workspace'}</span>
          </div>
          <button className="lg:hidden ml-auto" onClick={() => setSidebarOpen(false)}>
            <X className={`w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="mb-2">
            <p className={`text-xs font-semibold uppercase tracking-wider px-3 mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>MENU</p>
            {navItems.slice(0, 7).map((item) => (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all group ${
                  isActive(item.path)
                    ? 'text-white shadow-lg'
                    : darkMode
                    ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`}
                style={isActive(item.path) ? { background: `linear-gradient(135deg, ${primaryColor}, ${branding.secondaryColor || '#0284c7'})` } : {}}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="mt-4">
            <p className={`text-xs font-semibold uppercase tracking-wider px-3 mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>GENERAL</p>
            {navItems.slice(7).map((item) => (
              <Link
                key={item.id}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all ${
                  isActive(item.path)
                    ? 'text-white shadow-lg'
                    : darkMode
                    ? 'text-slate-400 hover:text-white hover:bg-slate-700'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`}
                style={isActive(item.path) ? { background: `linear-gradient(135deg, ${primaryColor}, ${branding.secondaryColor || '#0284c7'})` } : {}}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Plan badge */}
        <div className={`mx-3 mb-3 p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-sky-50 border-sky-100'}`}>
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-xs font-semibold text-sky-600 uppercase">{tenant?.plan || 'Free'} Plan</span>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'} mb-2`}>Upgrade for unlimited access</p>
          <Link to="/subscription" className="block text-center text-xs font-semibold text-white py-1.5 rounded-lg" style={{ background: `linear-gradient(135deg, ${primaryColor}, ${branding.secondaryColor || '#0284c7'})` }}>
            Upgrade Plan
          </Link>
        </div>

        {/* User */}
        <div className={`px-3 py-3 border-t ${darkMode ? 'border-slate-700' : 'border-gray-100'} relative`}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {user?.firstName?.[0] || 'U'}
            </div>
            <div className="min-w-0 text-left">
              <p className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user?.firstName} {user?.lastName}</p>
              <p className={`text-xs truncate ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{user?.email}</p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`} />
          </button>

          {profileOpen && (
            <div className={`absolute bottom-full left-3 right-3 mb-1 rounded-xl border shadow-lg py-1 z-50 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
              <Link to="/settings" className={`flex items-center gap-2 px-3 py-2 text-sm ${darkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                <Settings className="w-3.5 h-3.5" /> Settings
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50">
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className={`flex items-center gap-4 px-6 py-4 border-b ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'} shadow-sm flex-shrink-0`}>
          <button onClick={() => setSidebarOpen(true)} className={`lg:hidden p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}>
            <Menu className={`w-5 h-5 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`} />
          </button>

          <div className={`flex-1 max-w-md flex items-center gap-2 px-3 py-2 rounded-xl ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200'} border`}>
            <Search className={`w-4 h-4 ${darkMode ? 'text-slate-400' : 'text-gray-400'}`} />
            <input
              className={`flex-1 bg-transparent text-sm outline-none ${darkMode ? 'text-slate-200 placeholder-slate-500' : 'text-gray-700 placeholder-gray-400'}`}
              placeholder="Search datasets, reports, projects..."
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={toggleDarkMode} className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-100 text-gray-600'}`}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`p-2 rounded-xl transition-colors relative ${darkMode ? 'hover:bg-slate-700 text-slate-300' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {notifOpen && (
                <div className={`absolute right-0 top-full mt-2 w-80 rounded-2xl border shadow-xl z-50 py-2 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
                  <div className={`px-4 py-2 border-b ${darkMode ? 'border-slate-700' : 'border-gray-100'}`}>
                    <p className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</p>
                  </div>
                  {[
                    { title: 'New surveillance data available', time: '2 min ago', type: 'info' },
                    { title: 'AI report generation complete', time: '15 min ago', type: 'success' },
                    { title: 'Team member added to project', time: '1 hr ago', type: 'info' },
                  ].map((n, i) => (
                    <div key={i} className={`px-4 py-3 flex items-start gap-3 hover:bg-gray-50 cursor-pointer ${darkMode ? 'hover:bg-slate-700' : ''}`}>
                      <div className={`w-2 h-2 rounded-full mt-1.5 ${n.type === 'success' ? 'bg-emerald-500' : 'bg-sky-500'}`} />
                      <div>
                        <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-gray-700'}`}>{n.title}</p>
                        <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-gray-400'}`}>{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                {user?.firstName?.[0] || 'U'}
              </div>
              <div className="hidden xl:block">
                <p className={`text-sm font-semibold leading-tight ${darkMode ? 'text-white' : 'text-gray-800'}`}>{user?.firstName} {user?.lastName}</p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-400'}`}>{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Subscription Banner */}
        {tenant?.plan === 'free' && <SubscriptionBanner />}

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
