import { createContext, useContext } from 'react';
import type { ThemeMode, ThemePreference } from './types';

/** Same key and order as the mobile app. index.html reads this key too. */
export const STORAGE_KEY = 'le.theme';

export const nextPreference: Record<ThemePreference, ThemePreference> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

export function readPreference(): ThemePreference {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system'; // storage can be blocked by browser privacy settings
  }
}

export function savePreference(preference: ThemePreference) {
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // The choice then lasts only for this visit.
  }
}

export interface ThemeModeValue {
  preference: ThemePreference;
  mode: ThemeMode;
  cyclePreference: () => void;
}

export const ThemeModeContext = createContext<ThemeModeValue | null>(null);

export function useThemeMode(): ThemeModeValue {
  const value = useContext(ThemeModeContext);
  if (!value) throw new Error('useThemeMode must be used inside ThemeModeProvider');
  return value;
}
