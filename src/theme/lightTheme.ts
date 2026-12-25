import { base } from './base';
import { palette } from './tokens';
import type { AppTheme } from './types';

export const lightTheme: AppTheme = {
  ...base,
  mode: 'light',
  colors: {
    bgBase: palette.pearl,
    bgGradient: [palette.white, '#E3E8EF'],
    glass: 'rgba(255, 255, 255, 0.60)',
    glassStrong: 'rgba(255, 255, 255, 0.85)',
    borderSpecular: 'rgba(31, 38, 51, 0.08)',
    borderTop: 'rgba(255, 255, 255, 0.90)',
    highlight: 'rgba(255, 255, 255, 0.55)',
    accent: palette.lime,
    accentText: palette.limeText,
    accentTextSmall: palette.limeTextSmall,
    onAccent: palette.navy,
    textPrimary: palette.navy,
    textSecondary: '#5B6577',
    gridDot: 'rgba(31, 38, 51, 0.09)',
    spotlight: 'rgba(166, 216, 46, 0.22)',
    solid: palette.white,
  },
  glow: '0 0 18px rgba(166, 216, 46, 0.25)',
};
