import styled from 'styled-components';
import { StoreTiles } from '@/features/store-availability';
import { BoltEmblem, Container, Reveal, Section } from '@/shared/components';
import { CornerBrackets } from '@/shared/ui';
import { glass, media } from '@/theme';
import { launchContent } from '../data/content';

const Panel = styled.div`
  ${glass}
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(5)};
  padding: ${({ theme }) => theme.spacing(12)} ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.glow};
  text-align: center;

  ${media('md')} {
    padding: ${({ theme }) => theme.spacing(16)} ${({ theme }) => theme.spacing(10)};
  }
`;

const Title = styled.h2`
  font-size: clamp(2rem, 6vw, 3.25rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
`;

const Text = styled.p`
  max-width: 44ch;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.0625rem;
`;

export function LaunchCta() {
  const { title, text } = launchContent;

  return (
    <Section aria-labelledby="launch-title">
      <Container>
        <Reveal>
          <Panel>
            <CornerBrackets size={22} inset={12} />
            <BoltEmblem size={128} />
            <Title id="launch-title">{title}</Title>
            <Text>{text}</Text>
            <StoreTiles />
          </Panel>
        </Reveal>
      </Container>
    </Section>
  );
}
