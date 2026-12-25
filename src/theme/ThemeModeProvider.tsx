import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { ThemeProvider } from 'styled-components';
import { darkTheme } from './darkTheme';
import { lightTheme } from './lightTheme';
import { nextPreference, readPreference, savePreference, ThemeModeContext } from './themeMode';

const LIGHT_QUERY = '(prefers-color-scheme: light)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(LIGHT_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const systemPrefersLight = () => window.matchMedia(LIGHT_QUERY).matches;

/** Resolves System / Light / Dark into one theme and keeps the page in step with it. */
export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState(readPreference);
  const systemLight = useSyncExternalStore(subscribe, systemPrefersLight);
  const mode = preference === 'system' ? (systemLight ? 'light' : 'dark') : preference;
  const theme = mode === 'light' ? lightTheme : darkTheme;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.colors.bgBase);
  }, [mode, theme]);

  const value = useMemo(
    () => ({
      preference,
      mode,
      cyclePreference: () => {
        const next = nextPreference[preference];
        savePreference(next);
        setPreference(next);
      },
    }),
    [preference, mode],
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
