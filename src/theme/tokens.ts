/** Raw design tokens, ported from light_mobile_app/src/theme ("Liquid Obsidian"). */

export const palette = {
  lime: '#A6D82E',
  limeText: '#638C10', // large lime text on light backgrounds (a shade darker than the app's, for contrast)
  limeTextSmall: '#4F7009', // small lime text on light backgrounds (web addition, for contrast)
  navy: '#1F2633',
  obsidian: '#07090D',
  pearl: '#EEF1F5',
  white: '#FFFFFF',
} as const;

export const fonts = {
  sans: "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
} as const;

export const radius = { sm: '12px', md: '16px', lg: '24px', pill: '999px' } as const;

export const blur = { card: '18px', sheet: '24px' } as const;

export const breakpoints = { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' } as const;

/** 4px grid: spacing(4) = 16px. */
export const spacing = (n: number) => `${n * 4}px`;
