import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { ThemeModeProvider } from '@/theme';
import { StoreTile } from './StoreTile';
import { StoreTiles } from './StoreTiles';

window.matchMedia = () =>
  ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }) as unknown as MediaQueryList;

afterEach(cleanup);

test('shows both stores as coming soon, with nothing to click', () => {
  render(
    <ThemeModeProvider>
      <StoreTiles />
    </ThemeModeProvider>,
  );
  const list = screen.getByRole('list', { name: 'App availability' });
  expect(within(list).getByText('Coming soon to the App Store')).toBeTruthy();
  expect(within(list).getByText('Coming soon to Google Play')).toBeTruthy();
  expect(within(list).queryAllByRole('link')).toHaveLength(0);
  expect(within(list).queryAllByRole('button')).toHaveLength(0);
  expect(list.querySelectorAll('[tabindex]')).toHaveLength(0);
});

test('becomes a link once the store has an address', () => {
  render(
    <ThemeModeProvider>
      <StoreTile store={{ id: 'ios', name: 'App Store', url: 'https://example.com/app' }} />
    </ThemeModeProvider>,
  );
  const link = screen.getByRole('link', { name: 'Download on the App Store' });
  expect(link.getAttribute('href')).toBe('https://example.com/app');
});
