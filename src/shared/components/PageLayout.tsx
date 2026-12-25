import type { ReactNode } from 'react';
import styled from 'styled-components';
import { Backdrop } from './Backdrop';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

const Frame = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  overflow-x: clip;
`;

const Main = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const SkipLink = styled.a`
  position: absolute;
  left: ${({ theme }) => theme.spacing(4)};
  top: -100px;
  z-index: 20;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font-weight: 600;

  &:focus { top: ${({ theme }) => theme.spacing(4)}; }
`;

/** Backdrop, navbar, content and footer. */
export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <Frame>
      <SkipLink href="#content">Skip to content</SkipLink>
      <Backdrop />
      <Navbar />
      <Main id="content" tabIndex={-1}>
        {children}
      </Main>
      <Footer />
    </Frame>
  );
}
