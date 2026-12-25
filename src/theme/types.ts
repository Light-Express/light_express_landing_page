import type { blur, breakpoints, fonts, radius, spacing } from './tokens';

export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

export interface AppTheme {
  mode: ThemeMode;
  colors: {
    bgBase: string;
    bgGradient: readonly [string, string];
    glass: string;
    glassStrong: string;
    borderSpecular: string;
    borderTop: string;
    highlight: string;
    accent: string;
    /** Lime for large text. */
    accentText: string;
    /** Lime for small text. */
    accentTextSmall: string;
    onAccent: string;
    textPrimary: string;
    textSecondary: string;
  };
  glow: string;
  fonts: typeof fonts;
  radius: typeof radius;
  blur: typeof blur;
  breakpoints: typeof breakpoints;
  spacing: typeof spacing;
}
