import styled from 'styled-components';
import { ThemeToggle } from '@/shared/components';
import { fadeUp } from '@/theme';

const Page = styled.main`
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(6)};
  text-align: center;
  animation: ${fadeUp} 600ms ease both;
`;

const Corner = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.spacing(4)};
  right: ${({ theme }) => theme.spacing(4)};
`;

const Eyebrow = styled.p`
  color: ${({ theme }) => theme.colors.accentTextSmall};
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Title = styled.h1`
  font-size: clamp(2.25rem, 8vw, 4rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
`;

const Note = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** Placeholder for Feature 1. Feature sections are added here as each one is approved. */
export function LandingPage() {
  return (
    <Page>
      <Corner>
        <ThemeToggle />
      </Corner>
      <Eyebrow>Coming soon</Eyebrow>
      <Title>Light Express</Title>
      <Note>by Limelight Couriers</Note>
    </Page>
  );
}
