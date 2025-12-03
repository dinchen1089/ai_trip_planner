
import { create } from 'zustand';
import { darkColors, lightColors } from './colors';
import { ThemeColors, ThemeMode } from '../types/types';

interface ThemeState {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'light',
  colors: lightColors,
  toggleTheme: () =>
    set((state) => ({
      mode: state.mode === 'light' ? 'dark' : 'light',
      colors: state.mode === 'light' ? darkColors : lightColors,
    })),
}));
