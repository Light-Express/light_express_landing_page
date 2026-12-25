import styled from 'styled-components';
import limelightLogo from '@/assets/brand/limelight-logo.png';
import { config } from '@/shared/lib/config';
import { media } from '@/theme';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

const Root = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.borderSpecular};
  padding-block: ${({ theme }) => theme.spacing(10)} ${({ theme }) => theme.spacing(8)};
`;

const Top = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(8)};
  text-align: center;

  ${media('md')} {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
`;

const About = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;

  > span { color: ${({ theme }) => theme.colors.textPrimary}; padding-left: ${({ theme }) => theme.spacing(3)}; }

  ${media('md')} {
    align-items: flex-start;

    > span { padding-left: ${({ theme }) => theme.spacing(3)}; }
  }
`;

/* The company logo has dark grey lettering, so it always sits on white. */
const CompanyTile = styled.div`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.radius.md};
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors.borderSpecular};

  img { width: 168px; height: auto; }
`;

const Legal = styled.p`
  margin-top: ${({ theme }) => theme.spacing(8)};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.8125rem;
  text-align: center;
`;

export function Footer() {
  return (
    <Root>
      <Container>
        <Top>
          <About>
            <BrandMark size={32} />
            <p>A courier app for {config.city}. Coming soon to iOS and Android.</p>
          </About>
          <CompanyTile>
            <img src={limelightLogo} alt={`${config.companyName}: relax, we dey bring am quick`} />
          </CompanyTile>
        </Top>
        <Legal>
          © {new Date().getFullYear()} {config.companyName}. All rights reserved.
        </Legal>
      </Container>
    </Root>
  );
}
