import type { ReactNode } from 'react';
import { GlobalStyle, ThemeModeProvider } from '@/theme';

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <ThemeModeProvider>
    <GlobalStyle />
    {children}
  </ThemeModeProvider>
);
