import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      name: '',
      examDate: null,
      hasOnboarded: false,
      dailyTargetMins: 180,
      setName: (name) => set({ name }),
      setExamDate: (date) => set({ examDate: date }),
      completeOnboarding: () => set({ hasOnboarded: true }),
      setDailyTarget: (mins) => set({ dailyTargetMins: mins }),
    }),
    {
      name: 'studybloom-settings',
    }
  )
);
