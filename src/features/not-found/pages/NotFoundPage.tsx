import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { BoltEmblem, PageLayout } from '@/shared/components';
import { fadeUp } from '@/theme';

const Body = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(5)};
  padding: ${({ theme }) => theme.spacing(16)} ${({ theme }) => theme.spacing(6)};
  text-align: center;
  animation: ${fadeUp} 600ms ease both;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 7vw, 3rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const HomeLink = styled(Link)`
  padding: ${({ theme }) => theme.spacing(3.5)} ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  box-shadow: ${({ theme }) => theme.glow};
  font-weight: 600;
`;

export function NotFoundPage() {
  // The host answers every address with the app, so tell search engines not to list unknown ones.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found | Light Express';
    const robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' });
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <PageLayout>
      <Body>
        <BoltEmblem size={128} />
        <Title>Page not found</Title>
        <Text>This address doesn’t lead anywhere.</Text>
        <HomeLink to="/">Back to home</HomeLink>
      </Body>
    </PageLayout>
  );
}
