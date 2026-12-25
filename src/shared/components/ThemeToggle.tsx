import { Moon, Sun, SunMoon } from 'lucide-react';
import styled from 'styled-components';
import { useThemeMode, type ThemePreference } from '@/theme';

const LABEL: Record<ThemePreference, string> = {
  system: 'System theme',
  light: 'Light theme',
  dark: 'Dark theme',
};
const ICON = { system: SunMoon, light: Sun, dark: Moon };

const Button = styled.button`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid ${({ theme }) => theme.colors.borderSpecular};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(${({ theme }) => theme.blur.card});
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 200ms ease;

  &:hover { box-shadow: ${({ theme }) => theme.glow}; }
  &:active { transform: scale(0.95); }
`;

/** One-tap switch: System → Light → Dark, as in the mobile app. */
export function ThemeToggle() {
  const { preference, cyclePreference } = useThemeMode();
  const Icon = ICON[preference];
  const label = `${LABEL[preference]}. Click to change.`;

  return (
    <Button type="button" onClick={cyclePreference} aria-label={label} title={label}>
      <Icon size={18} aria-hidden />
    </Button>
  );
}
