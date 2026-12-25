import styled from 'styled-components';
import { Reveal } from '@/shared/components';
import { glass } from '@/theme';
import { plannedContent } from '../data/content';

const Root = styled.div`
  margin-top: ${({ theme }) => theme.spacing(16)};
  text-align: center;
`;

const Heading = styled.h3`
  font-size: clamp(1.375rem, 4vw, 1.75rem);
  letter-spacing: -0.01em;
`;

const Intro = styled.p`
  margin: ${({ theme }) => theme.spacing(2)} 0 ${({ theme }) => theme.spacing(8)};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(4)};
  margin: 0;
  padding: 0;
  list-style: none;

  li { flex: 1 1 12rem; max-width: 20rem; }
`;

/* Dashed edge and no hover: these are not available yet. */
const Card = styled.div`
  ${glass}
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  height: 100%;
  padding: ${({ theme }) => theme.spacing(5)} ${({ theme }) => theme.spacing(4)};
  border-style: dashed;
  border-radius: ${({ theme }) => theme.radius.lg};

  svg { color: ${({ theme }) => theme.colors.accentText}; }
`;

const Title = styled.h4`
  margin: 0;
  font-size: 1rem;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
`;

const Soon = styled.span`
  margin-top: auto;
  padding: 2px ${({ theme }) => theme.spacing(2.5)};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export function PlannedFeatures() {
  const { title, text, badge, items } = plannedContent;

  return (
    <Root>
      <Reveal>
        <Heading>{title}</Heading>
        <Intro>{text}</Intro>
      </Reveal>
      <List aria-label={title}>
        {items.map(({ Icon, title: itemTitle, text: itemText }, index) => (
          <li key={itemTitle}>
            <Reveal delay={index * 80}>
              <Card>
                <Icon size={28} aria-hidden />
                <Title>{itemTitle}</Title>
                <Text>{itemText}</Text>
                <Soon>{badge}</Soon>
              </Card>
            </Reveal>
          </li>
        ))}
      </List>
    </Root>
  );
}
