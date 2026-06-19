import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export function TenantRoute({ children }) {
  const { user, tenant } = useAuthStore();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'super_admin') return <Navigate to="/admin" replace />;
  if (!tenant) return <Navigate to="/login" replace />;

  return children;
}

export function AdminRoute({ children }) {
  const { user } = useAuthStore();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'super_admin') return <Navigate to="/dashboard" replace />;

  return children;
}

export function PublicRoute({ children }) {
  const { user } = useAuthStore();

  if (user) {
    if (user.role === 'super_admin') return <Navigate to="/admin" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
