import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      tenant: null,
      loading: false,
      error: null,

      setUser: (user) => set({ user }),
      setTenant: (tenant) => set({ tenant }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      logout: () => set({ user: null, tenant: null, error: null }),

      updateTenantStatus: (status) =>
        set((state) => ({
          tenant: state.tenant ? { ...state.tenant, status } : null,
        })),

      updateBranding: (branding) =>
        set((state) => ({
          tenant: state.tenant ? { ...state.tenant, branding } : null,
        })),
    }),
    {
      name: 'epilytics-auth',
      partialize: (state) => ({ user: state.user, tenant: state.tenant }),
    }
  )
);

export default useAuthStore;
