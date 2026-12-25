import { base } from './base';
import { palette } from './tokens';
import type { AppTheme } from './types';

export const darkTheme: AppTheme = {
  ...base,
  mode: 'dark',
  colors: {
    bgBase: palette.obsidian,
    bgGradient: [palette.navy, palette.obsidian],
    glass: 'rgba(31, 38, 51, 0.55)',
    glassStrong: 'rgba(31, 38, 51, 0.82)',
    borderSpecular: 'rgba(255, 255, 255, 0.10)',
    borderTop: 'rgba(255, 255, 255, 0.22)',
    highlight: 'rgba(255, 255, 255, 0.08)',
    accent: palette.lime,
    accentText: palette.lime,
    accentTextSmall: palette.lime,
    onAccent: palette.navy,
    textPrimary: '#F4F6F8',
    textSecondary: '#9AA3B2',
    gridDot: 'rgba(255, 255, 255, 0.07)',
    spotlight: 'rgba(166, 216, 46, 0.16)',
    solid: '#1B2230',
  },
  glow: '0 0 24px rgba(166, 216, 46, 0.4)',
};
