import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { config } from '@/shared/lib/config';
import { fadeUp, glass, media } from '@/theme';
import { BrandMark } from './BrandMark';
import { Container } from './Container';
import { ThemeToggle } from './ThemeToggle';

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  padding-top: ${({ theme }) => theme.spacing(3)};
  animation: ${fadeUp} 500ms ease backwards;

  /* Fades out content scrolling past the gap above the floating bar, as the app does under its tab bar. */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 50%;
    z-index: -1;
    background: linear-gradient(${({ theme }) => theme.colors.bgGradient[0]} 35%, transparent);
  }
`;

const Bar = styled.nav`
  ${glass}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(2)}
    ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.radius.pill};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(6)};
`;

const Links = styled.ul`
  display: none;
  gap: ${({ theme }) => theme.spacing(6)};
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.9375rem;
  font-weight: 500;

  a { color: ${({ theme }) => theme.colors.textSecondary}; }
  a:hover { color: ${({ theme }) => theme.colors.textPrimary}; }

  ${media('md')} {
    display: flex;
  }
`;

export function Navbar() {
  return (
    <Header>
      <Container>
        <Bar aria-label="Main">
          <Link to="/" aria-label={`${config.appName} home`} onClick={() => window.scrollTo({ top: 0 })}>
            <BrandMark size={32} />
          </Link>
          <Actions>
            {config.navLinks.length > 0 && (
              <Links>
                {config.navLinks.map((link) => (
                  <li key={link.sectionId}>
                    <a href={`/#${link.sectionId}`}>{link.label}</a>
                  </li>
                ))}
              </Links>
            )}
            <ThemeToggle />
          </Actions>
        </Bar>
      </Container>
    </Header>
  );
}
