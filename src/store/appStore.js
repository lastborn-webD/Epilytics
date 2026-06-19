import { create } from 'zustand';

const useAppStore = create((set) => ({
  sidebarCollapsed: false,
  darkMode: false,
  activeModule: 'dashboard',
  notifications: [],
  activities: [],

  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setDarkMode: (dark) => set({ darkMode: dark }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setActiveModule: (module) => set({ activeModule: module }),
  addNotification: (notification) =>
    set((state) => ({ notifications: [notification, ...state.notifications] })),
  clearNotifications: () => set({ notifications: [] }),
}));

export default useAppStore;
