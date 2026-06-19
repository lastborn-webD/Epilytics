import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Palette, User, Bell, Shield, Globe, Save, Upload, Eye } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useAppStore from '../../store/appStore';
import { tenantService } from '../../services/mockData';
import { toast } from 'sonner';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: SettingsIcon },
];

export default function Settings() {
  const { user, tenant, updateBranding } = useAuthStore();
  const { darkMode } = useAppStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);

  const [branding, setBranding] = useState({
    primaryColor: tenant?.branding?.primaryColor || '#0ea5e9',
    secondaryColor: tenant?.branding?.secondaryColor || '#0284c7',
    accentColor: tenant?.branding?.accentColor || '#22c55e',
    welcomeMessage: tenant?.branding?.welcomeMessage || 'Welcome to your workspace',
    sidebarStyle: tenant?.branding?.sidebarStyle || 'dark',
    themeMode: tenant?.branding?.themeMode || 'light',
  });

  const primaryColor = tenant?.branding?.primaryColor || '#0ea5e9';

  const saveBranding = async () => {
    setSaving(true);
    try {
      await tenantService.updateBranding(tenant?.tenantId, branding);
      updateBranding(branding);
      toast.success('Branding saved successfully!');
    } catch (err) {
      toast.error('Failed to save branding');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`p-6 space-y-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans' }}>Settings</h1>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Manage your workspace and account preferences</p>
      </div>

      <div className="flex gap-1 p-1 rounded-xl border w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id ? 'text-white shadow-sm' : darkMode ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
            style={activeTab === tab.id ? { background: primaryColor } : {}}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl space-y-6">
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Organization Profile</h3>
            <div className="space-y-4">
              {[
                { label: 'Organization Name', value: tenant?.name || '' },
                { label: 'Organization Type', value: tenant?.type || '' },
                { label: 'Country', value: tenant?.country || '' },
                { label: 'Organization Email', value: tenant?.email || '' },
                { label: 'Website', value: tenant?.website || '' },
              ].map((field, i) => (
                <div key={i}>
                  <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{field.label}</label>
                  <input
                    defaultValue={field.value}
                    className={`w-full border rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => toast.success('Profile saved!')}
              className="mt-5 flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              style={{ background: primaryColor }}
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>

          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Personal Info</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>First Name</label>
                  <input defaultValue={user?.firstName} className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Last Name</label>
                  <input defaultValue={user?.lastName} className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Email</label>
                <input defaultValue={user?.email} className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Job Title</label>
                <input defaultValue={user?.jobTitle} className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`} />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'branding' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl space-y-6">
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Workspace Branding</h3>

            {/* Logo Upload */}
            <div className="mb-6">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Organization Logo</label>
              <div className={`border-2 border-dashed rounded-xl p-6 text-center ${darkMode ? 'border-slate-600 hover:border-sky-500' : 'border-gray-300 hover:border-sky-400'} transition-colors cursor-pointer`}>
                <Upload className={`w-8 h-8 mx-auto mb-2 ${darkMode ? 'text-slate-500' : 'text-gray-300'}`} />
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Upload logo (PNG, SVG, max 2MB)</p>
              </div>
            </div>

            {/* Colors */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Primary Color', key: 'primaryColor' },
                { label: 'Secondary Color', key: 'secondaryColor' },
                { label: 'Accent Color', key: 'accentColor' },
              ].map((c) => (
                <div key={c.key}>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{c.label}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={branding[c.key]}
                      onChange={(e) => setBranding({ ...branding, [c.key]: e.target.value })}
                      className="w-10 h-10 rounded-lg border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={branding[c.key]}
                      onChange={(e) => setBranding({ ...branding, [c.key]: e.target.value })}
                      className={`flex-1 border rounded-xl px-3 py-2 text-xs font-mono outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Welcome Message */}
            <div className="mb-6">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Welcome Message</label>
              <input
                value={branding.welcomeMessage}
                onChange={(e) => setBranding({ ...branding, welcomeMessage: e.target.value })}
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`}
              />
            </div>

            {/* Sidebar Style */}
            <div className="mb-6">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>Sidebar Style</label>
              <div className="flex gap-3">
                {['dark', 'light'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setBranding({ ...branding, sidebarStyle: s })}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                      branding.sidebarStyle === s
                        ? 'text-white border-transparent'
                        : darkMode ? 'border-slate-600 text-slate-300' : 'border-gray-200 text-gray-600'
                    }`}
                    style={branding.sidebarStyle === s ? { background: primaryColor } : {}}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className={`p-4 rounded-xl border mb-6 ${darkMode ? 'border-slate-700 bg-slate-700' : 'border-gray-200 bg-gray-50'}`}>
              <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>PREVIEW</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.secondaryColor})` }} />
                <span className="font-bold text-sm" style={{ color: branding.primaryColor }}>Epilytics</span>
                <span className="mx-2 text-gray-300">|</span>
                <span className={`text-xs ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>{branding.welcomeMessage}</span>
              </div>
            </div>

            <button
              onClick={saveBranding}
              disabled={saving}
              className="flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${branding.secondaryColor})` }}
            >
              {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Branding</>}
            </button>
          </div>
        </motion.div>
      )}

      {activeTab === 'notifications' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notification Preferences</h3>
            <div className="space-y-4">
              {[
                { label: 'New Dataset Uploads', desc: 'When a team member uploads a new dataset', enabled: true },
                { label: 'AI Report Ready', desc: 'When an AI-generated report is complete', enabled: true },
                { label: 'Team Activity', desc: 'Daily summary of team activities', enabled: false },
                { label: 'Surveillance Alerts', desc: 'Critical disease surveillance alerts', enabled: true },
                { label: 'Subscription Updates', desc: 'Plan changes and billing notifications', enabled: true },
                { label: 'Weekly Analytics Report', desc: 'Weekly summary of your data metrics', enabled: false },
              ].map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-50'} transition-colors`}>
                  <div>
                    <p className={`font-medium text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.label}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{item.desc}</p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full relative transition-all ${item.enabled ? '' : darkMode ? 'bg-slate-600' : 'bg-gray-200'}`}
                    style={item.enabled ? { background: primaryColor } : {}}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${item.enabled ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'security' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl space-y-5">
          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Change Password</h3>
            <div className="space-y-4">
              {['Current Password', 'New Password', 'Confirm New Password'].map((field, i) => (
                <div key={i}>
                  <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>{field}</label>
                  <input type="password" className={`w-full border rounded-xl px-4 py-3 text-sm outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-gray-50 border-gray-200'}`} placeholder="••••••••" />
                </div>
              ))}
            </div>
            <button onClick={() => toast.success('Password updated!')} className="mt-4 flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: primaryColor }}>
              <Shield className="w-4 h-4" /> Update Password
            </button>
          </div>

          <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
            <h3 className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Two-Factor Authentication</h3>
            <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Add an extra layer of security to your account</p>
            <button onClick={() => toast.info('2FA setup coming soon!')} className="border border-sky-500 text-sky-500 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-50 transition-colors">
              Enable 2FA
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
