import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTimerStore = create(
  persist(
    (set) => ({
      isRunning: false,
      secondsLeft: 45 * 60, // 45 min pomodoro by default
      sessionDuration: 45 * 60,
      breakDuration: 10 * 60,
      pomodorosCompleted: 0,
      
      setIsRunning: (isRunning) => set({ isRunning }),
      setSecondsLeft: (seconds) => set({ secondsLeft: seconds }),
      setSessionDuration: (duration) => set({ sessionDuration: duration }),
      setBreakDuration: (duration) => set({ breakDuration: duration }),
      incrementPomodoros: () => set((state) => ({ pomodorosCompleted: state.pomodorosCompleted + 1 })),
      resetTimer: () => set((state) => ({ secondsLeft: state.sessionDuration, isRunning: false })),
    }),
    {
      name: 'studybloom-timer',
    }
  )
);
