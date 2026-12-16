import { create } from 'zustand';

export type ThemePreference = 'light' | 'dark' | 'system';

type ThemeState = {
  mode: 'light' | 'dark';
  preference: ThemePreference;
  setPreference: (p: ThemePreference) => void;
  toggle: () => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'light',
  preference: 'system',
  setPreference: (p) => set({ preference: p, mode: p === 'dark' ? 'dark' : 'light' }),
  toggle: () => set((s) => ({ mode: s.mode === 'dark' ? 'light' : 'dark', preference: s.mode === 'dark' ? 'light' : 'dark' })),
}));
