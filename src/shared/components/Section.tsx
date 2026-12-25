import styled from 'styled-components';

export const Section = styled.section`
  /* Keeps the heading clear of the sticky navbar when jumping here. */
  scroll-margin-top: 80px;
  padding-block: ${({ theme }) => theme.spacing(16)};
`;
