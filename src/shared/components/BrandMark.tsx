import styled from 'styled-components';
import logoMark from '@/assets/brand/logo-mark.svg';
import { config } from '@/shared/lib/config';

// The artwork has the lime tile in the middle (41% of the width) with electric arcs around it.
const ART = 1 / 0.41;

const Row = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3.5)};
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
`;

const Mark = styled.span<{ $size: number }>`
  position: relative;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;

  img {
    position: absolute;
    top: 50%;
    left: 50%;
    width: ${({ $size }) => $size * ART}px;
    height: ${({ $size }) => $size * ART}px;
    max-width: none;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
`;

/** Lime bolt tile plus the wordmark, as in the mobile app. */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <Row>
      <Mark $size={size}>
        <img src={logoMark} alt="" />
      </Mark>
      {config.appName}
    </Row>
  );
}
