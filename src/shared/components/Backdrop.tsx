import styled from 'styled-components';

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(circle at 95% 92%, ${({ theme }) => theme.colors.spotlight}, transparent 42vmax),
    radial-gradient(circle at 5% 4%, ${({ theme }) => theme.colors.spotlight}, transparent 33vmax),
    radial-gradient(circle, ${({ theme }) => theme.colors.gridDot} 1px, transparent 1.5px) 0 0 / 22px 22px,
    radial-gradient(
      ellipse 110% 75% at 50% 0%,
      ${({ theme }) => theme.colors.bgGradient[0]},
      ${({ theme }) => theme.colors.bgGradient[1]}
    );
`;

/** The app's background: gradient, faint dot grid and two soft lime glows. */
export function Backdrop() {
  return <Layer aria-hidden />;
}
