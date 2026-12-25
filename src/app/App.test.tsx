import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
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
  window.history.pushState({}, '', '/');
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
  // Once in the hero, once in the closing panel.
  expect(screen.getAllByText('Coming soon to Google Play')).toHaveLength(2);
  expect(screen.getByRole('img', { name: /app home screen/i })).toBeTruthy();
});

test('lists the app features and links to them from the navbar', () => {
  render(<App />);
  const features = screen.getByRole('region', { name: 'Deliveries made simple' });
  expect(within(features).getByRole('heading', { name: 'Live tracking' })).toBeTruthy();
  // hidden: true because the navbar links only show from tablet width up.
  expect(screen.getByRole('link', { name: 'Features', hidden: true }).getAttribute('href')).toBe('/#features');
});

test('lists what is planned, marked as coming soon', () => {
  render(<App />);
  const planned = within(screen.getByRole('list', { name: 'More on the way' }));
  for (const name of ['Shopping', 'Food orders', 'Groceries', 'Drugs', 'Subscriptions']) {
    expect(planned.getByRole('heading', { name })).toBeTruthy();
  }
  expect(planned.getAllByText('Coming soon')).toHaveLength(5);
});

test('explains the three steps and links to them', () => {
  render(<App />);
  const steps = within(screen.getByRole('region', { name: 'Three steps to send' })).getAllByRole('heading', { level: 3 });
  expect(steps.map((step) => step.textContent)).toEqual(['Book', 'Pay', 'Track']);
  expect(screen.getByRole('link', { name: 'How it works', hidden: true }).getAttribute('href')).toBe('/#how-it-works');
});

test('closes with a launch panel that repeats the store tiles', () => {
  render(<App />);
  const panel = within(screen.getByRole('region', { name: 'Something fast is coming.' }));
  expect(panel.getByText('Coming soon to the App Store')).toBeTruthy();
  expect(panel.queryAllByRole('link')).toHaveLength(0);
});

test('shows a not found screen for unknown addresses, hidden from search engines', () => {
  window.history.pushState({}, '', '/nope');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Back to home' }).getAttribute('href')).toBe('/');
  expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex');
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
