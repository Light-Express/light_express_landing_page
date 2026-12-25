import { css } from 'styled-components';

/** The app's glass material: translucent tint, blur and a thin specular border. */
export const glass = css`
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.borderSpecular};
  -webkit-backdrop-filter: blur(${({ theme }) => theme.blur.card});
  backdrop-filter: blur(${({ theme }) => theme.blur.card});

  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    background: ${({ theme }) => theme.colors.solid};
  }

  @media (prefers-reduced-transparency: reduce) {
    background: ${({ theme }) => theme.colors.solid};
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
`;
