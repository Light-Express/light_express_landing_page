import styled from 'styled-components';
import { Container, Reveal, SectionHeading } from '@/shared/components';
import { GlassCard } from '@/shared/ui';
import { media } from '@/theme';
import { appFeaturesContent } from '../data/content';

const Section = styled.section`
  /* Keeps the heading clear of the sticky navbar when jumping here. */
  scroll-margin-top: 80px;
  padding-block: ${({ theme }) => theme.spacing(16)};
`;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(4)};
  margin: 0;
  padding: 0;
  list-style: none;

  ${media('sm')} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media('lg')} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const IconTile = styled.span`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  box-shadow: ${({ theme }) => theme.glow};
`;

const Title = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  font-size: 1.125rem;
  line-height: 1.3;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9375rem;
`;

export function AppFeatures() {
  const { eyebrow, title, text, items } = appFeaturesContent;

  return (
    <Section id="features" aria-labelledby="features-title">
      <Container>
        <Reveal>
          <SectionHeading id="features-title" eyebrow={eyebrow} title={title} text={text} />
        </Reveal>
        <Grid>
          {items.map(({ Icon, title: itemTitle, text: itemText }, index) => (
            <li key={itemTitle}>
              <Reveal delay={index * 100}>
                <GlassCard>
                  <IconTile>
                    <Icon size={24} aria-hidden />
                  </IconTile>
                  <Title>{itemTitle}</Title>
                  <Text>{itemText}</Text>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
