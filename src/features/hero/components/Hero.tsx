import styled, { css } from 'styled-components';
import { StoreTiles } from '@/features/store-availability';
import { Container } from '@/shared/components';
import { fadeUp, media, ripple, slideUp } from '@/theme';
import { heroContent } from '../data/content';
import { PhoneMockup } from './PhoneMockup';

const Section = styled.section`
  padding-block: ${({ theme }) => theme.spacing(12)} ${({ theme }) => theme.spacing(20)};
`;

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  gap: ${({ theme }) => theme.spacing(20)};
  text-align: center;

  ${media('lg')} {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    align-items: center;
    gap: ${({ theme }) => theme.spacing(12)};
    text-align: left;
  }
`;

/* Each block arrives a little after the one before it. */
const enter = (step: number) => css`
  animation: ${fadeUp} 700ms ${step * 110}ms ease both;
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(5)};
  width: 100%;

  ${media('lg')} {
    align-items: flex-start;
  }
`;

const Badge = styled.p`
  ${enter(0)}
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2.5)};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid ${({ theme }) => theme.colors.borderSpecular};
  background: ${({ theme }) => theme.colors.glass};
  color: ${({ theme }) => theme.colors.accentTextSmall};
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Dot = styled.span`
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: inherit;
    opacity: 0;
    animation: ${ripple} 1.8s ease-out infinite;
  }
`;

const Title = styled.h1`
  animation: ${slideUp} 700ms ease both;
  max-width: 13ch;
  font-size: clamp(2.5rem, 8vw, 4.25rem);
  line-height: 1.06;
  letter-spacing: -0.03em;

  span { color: ${({ theme }) => theme.colors.accentText}; }
`;

const Tagline = styled.p`
  ${enter(2)}
  font-size: clamp(1.125rem, 3.5vw, 1.375rem);
  font-style: italic;
  font-weight: 500;
`;

const Text = styled.p`
  ${enter(3)}
  max-width: 46ch;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.0625rem;
`;

const Stores = styled.div`
  ${enter(4)}
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing(2)};

  ${media('lg')} {
    ul { justify-content: start; }
  }
`;

const Preview = styled.div`
  ${enter(2)}
`;

export function Hero() {
  const { badge, headline, tagline, text } = heroContent;

  return (
    <Section>
      <Grid>
        <Copy>
          <Badge>
            <Dot aria-hidden />
            {badge}
          </Badge>
          <Title>
            {headline.start} <span>{headline.highlight}</span>
          </Title>
          <Tagline>{tagline}</Tagline>
          <Text>{text}</Text>
          <Stores>
            <StoreTiles />
          </Stores>
        </Copy>
        <Preview>
          <PhoneMockup />
        </Preview>
      </Grid>
    </Section>
  );
}
