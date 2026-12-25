import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

function mockSystemTheme(prefersLight: boolean) {
  vi.stubGlobal('matchMedia', () => ({
    matches: prefersLight,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

const themeOnPage = () => document.documentElement.getAttribute('data-theme');
const toggle = () => screen.getByRole('button', { name: /theme/i });

beforeEach(() => {
  localStorage.clear();
  mockSystemTheme(false);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('frames the page with a navbar and footer', () => {
  render(<App />);
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeTruthy();
  expect(screen.getByRole('contentinfo')).toBeTruthy();
  expect(screen.getByRole('img', { name: /limelight couriers/i })).toBeTruthy();
});

test('opens with the hero: headline, store tiles and app preview', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Send anything around Uyo.');
  expect(screen.getByText('Coming soon to Google Play')).toBeTruthy();
  expect(screen.getByRole('img', { name: /app home screen/i })).toBeTruthy();
});

test('lists the app features and links to them from the navbar', () => {
  render(<App />);
  expect(screen.getByRole('region', { name: 'Deliveries made simple' }).querySelectorAll('h3')).toHaveLength(4);
  // hidden: true because the navbar links only show from tablet width up.
  expect(screen.getByRole('link', { name: 'Features', hidden: true }).getAttribute('href')).toBe('#features');
});

test('follows the system theme by default', () => {
  mockSystemTheme(true);
  render(<App />);
  expect(themeOnPage()).toBe('light');
  expect(toggle().getAttribute('aria-label')).toMatch(/system/i);
});

test('cycles System, Light, Dark and saves the choice', () => {
  render(<App />);
  expect(themeOnPage()).toBe('dark');

  fireEvent.click(toggle());
  expect(themeOnPage()).toBe('light');
  expect(localStorage.getItem('le.theme')).toBe('light');

  fireEvent.click(toggle());
  expect(themeOnPage()).toBe('dark');
  expect(localStorage.getItem('le.theme')).toBe('dark');

  fireEvent.click(toggle());
  expect(localStorage.getItem('le.theme')).toBe('system');
});

test('restores a saved choice over the system theme', () => {
  localStorage.setItem('le.theme', 'light');
  render(<App />);
  expect(themeOnPage()).toBe('light');
});
