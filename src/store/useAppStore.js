import { create } from 'zustand';

export const useAppStore = create((set) => ({
  activeTab: 'home',
  pendingBadge: null,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setPendingBadge: (badge) => set({ pendingBadge: badge }),
  clearPendingBadge: () => set({ pendingBadge: null }),
}));
