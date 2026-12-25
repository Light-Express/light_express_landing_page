import styled from 'styled-components';
import { StoreTiles } from '@/features/store-availability';
import { PageLayout } from '@/shared/components';
import { fadeUp } from '@/theme';

const Placeholder = styled.section`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  justify-items: center;
  gap: ${({ theme }) => theme.spacing(4)};
  min-height: 60vh;
  padding: ${({ theme }) => theme.spacing(10)} ${({ theme }) => theme.spacing(6)};
  text-align: center;
  animation: ${fadeUp} 600ms ease both;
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

/** Feature sections are added here as each one is approved. */
export function LandingPage() {
  return (
    <PageLayout>
      <Placeholder>
        <Eyebrow>Coming soon</Eyebrow>
        <Title>Light Express</Title>
        <Note>by Limelight Couriers</Note>
        <StoreTiles />
      </Placeholder>
    </PageLayout>
  );
}
