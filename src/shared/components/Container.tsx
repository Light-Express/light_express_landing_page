import styled from 'styled-components';
import { media } from '@/theme';

export const Container = styled.div`
  width: 100%;
  max-width: 1152px;
  margin-inline: auto;
  padding-inline: ${({ theme }) => theme.spacing(5)};

  ${media('md')} {
    padding-inline: ${({ theme }) => theme.spacing(8)};
  }
`;
