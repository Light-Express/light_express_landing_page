import styled, { css } from 'styled-components';
import { glass } from '@/theme';
import type { Store } from '../data/stores';
import { AppleLogo, GooglePlayLogo } from './StoreLogos';

const LOGO = { ios: AppleLogo, android: GooglePlayLogo };

const tile = css`
  ${glass}
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  width: 100%;
  min-height: 64px;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.radius.md};
  text-align: left;
  line-height: 1.25;
`;

/* Not live yet: no hover, no pointer, nothing to focus. */
const Upcoming = styled.div`
  ${tile}
  cursor: default;
  user-select: none;
`;

const Live = styled.a`
  ${tile}
  transition: transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.glow};
  }
`;

const Words = styled.span`
  display: flex;
  flex-direction: column;
`;

const Lead = styled.span`
  color: ${({ theme }) => theme.colors.accentTextSmall};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const Name = styled.span`
  font-size: 1.125rem;
  font-weight: 700;
`;

const ScreenReaderOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

export function StoreTile({ store }: { store: Store }) {
  const Logo = LOGO[store.id];
  const lead = store.url ? 'Download on' : 'Coming soon to';
  const sentence = `${lead} ${store.name === 'App Store' ? 'the ' : ''}${store.name}`;

  const content = (
    <>
      <Logo />
      <Words aria-hidden="true">
        <Lead>{lead}</Lead>
        <Name>{store.name}</Name>
      </Words>
      <ScreenReaderOnly>{sentence}</ScreenReaderOnly>
    </>
  );

  return store.url ? (
    <Live href={store.url} rel="noopener">
      {content}
    </Live>
  ) : (
    <Upcoming>{content}</Upcoming>
  );
}
