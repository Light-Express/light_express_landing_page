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
    /** Backdrop dot grid. */
    gridDot: string;
    /** Soft lime light in the backdrop corners. */
    spotlight: string;
    /** Opaque stand-in for glass when blur is unavailable or unwanted. */
    solid: string;
  };
  glow: string;
  fonts: typeof fonts;
  radius: typeof radius;
  blur: typeof blur;
  breakpoints: typeof breakpoints;
  spacing: typeof spacing;
}
