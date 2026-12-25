import styled from 'styled-components';
import { glass } from '@/theme';

/** The app's glass card, with a slight lift on hover. */
export const GlassCard = styled.div`
  ${glass}
  height: 100%;
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: inset 0 1px 0 ${({ theme }) => theme.colors.borderTop};
  transition: transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: inset 0 1px 0 ${({ theme }) => theme.colors.borderTop}, ${({ theme }) => theme.glow};
  }
`;
