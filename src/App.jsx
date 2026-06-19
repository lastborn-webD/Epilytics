import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Tenant
import TenantLayout from './components/tenant/TenantLayout';
import Dashboard from './pages/tenant/Dashboard';
import Surveillance from './pages/tenant/Surveillance';
import Research from './pages/tenant/Research';
import AIAssistant from './pages/tenant/AIAssistant';
import Analytics from './pages/tenant/Analytics';
import Reports from './pages/tenant/Reports';
import Collaboration from './pages/tenant/Collaboration';
import UsersPage from './pages/tenant/UsersPage';
import SubscriptionPage from './pages/tenant/SubscriptionPage';
import Settings from './pages/tenant/Settings';

// Admin
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminTenants from './pages/admin/AdminTenants';
import AdminUsers from './pages/admin/AdminUsers';
import AdminRevenue from './pages/admin/AdminRevenue';
import AdminAuditLogs from './pages/admin/AdminAuditLogs';

// Route guards
import { TenantRoute, AdminRoute, PublicRoute } from './components/ProtectedRoute';

function TenantApp({ children }) {
  return (
    <TenantRoute>
      <TenantLayout>{children}</TenantLayout>
    </TenantRoute>
  );
}

function AdminApp({ children }) {
  return (
    <AdminRoute>
      <AdminLayout>{children}</AdminLayout>
    </AdminRoute>
  );
}

// Simple placeholder for missing admin pages
function AdminPlaceholder({ title }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
      <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 text-center">
        <p className="text-slate-400">This section is under active development.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors expand={false} />
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

        {/* Tenant Routes */}
        <Route path="/dashboard" element={<TenantApp><Dashboard /></TenantApp>} />
        <Route path="/surveillance" element={<TenantApp><Surveillance /></TenantApp>} />
        <Route path="/research" element={<TenantApp><Research /></TenantApp>} />
        <Route path="/ai-assistant" element={<TenantApp><AIAssistant /></TenantApp>} />
        <Route path="/analytics" element={<TenantApp><Analytics /></TenantApp>} />
        <Route path="/reports" element={<TenantApp><Reports /></TenantApp>} />
        <Route path="/collaboration" element={<TenantApp><Collaboration /></TenantApp>} />
        <Route path="/users" element={<TenantApp><UsersPage /></TenantApp>} />
        <Route path="/subscription" element={<TenantApp><SubscriptionPage /></TenantApp>} />
        <Route path="/settings" element={<TenantApp><Settings /></TenantApp>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminApp><AdminOverview /></AdminApp>} />
        <Route path="/admin/tenants" element={<AdminApp><AdminTenants /></AdminApp>} />
        <Route path="/admin/users" element={<AdminApp><AdminUsers /></AdminApp>} />
        <Route path="/admin/subscriptions" element={<AdminApp><AdminPlaceholder title="Subscriptions" /></AdminApp>} />
        <Route path="/admin/revenue" element={<AdminApp><AdminRevenue /></AdminApp>} />
        <Route path="/admin/analytics" element={<AdminApp><AdminPlaceholder title="Platform Analytics" /></AdminApp>} />
        <Route path="/admin/ai-usage" element={<AdminApp><AdminPlaceholder title="AI Usage" /></AdminApp>} />
        <Route path="/admin/audit-logs" element={<AdminApp><AdminAuditLogs /></AdminApp>} />
        <Route path="/admin/settings" element={<AdminApp><AdminPlaceholder title="Platform Settings" /></AdminApp>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
