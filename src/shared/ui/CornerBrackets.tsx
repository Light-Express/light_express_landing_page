import styled from 'styled-components';

const Corner = styled.i<{ $size: number; $inset: number }>`
  position: absolute;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border: 0 solid ${({ theme }) => theme.colors.accent};
  pointer-events: none;

  &[data-pos='tl'] { top: ${({ $inset }) => $inset}px; left: ${({ $inset }) => $inset}px; border-width: 2px 0 0 2px; border-top-left-radius: 6px; }
  &[data-pos='tr'] { top: ${({ $inset }) => $inset}px; right: ${({ $inset }) => $inset}px; border-width: 2px 2px 0 0; border-top-right-radius: 6px; }
  &[data-pos='bl'] { bottom: ${({ $inset }) => $inset}px; left: ${({ $inset }) => $inset}px; border-width: 0 0 2px 2px; border-bottom-left-radius: 6px; }
  &[data-pos='br'] { bottom: ${({ $inset }) => $inset}px; right: ${({ $inset }) => $inset}px; border-width: 0 2px 2px 0; border-bottom-right-radius: 6px; }
`;

/** The app's four lime "HUD" corner marks. Decorative; the parent must be positioned. */
export function CornerBrackets({ size = 14, inset = 8 }: { size?: number; inset?: number }) {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((pos) => (
        <Corner key={pos} data-pos={pos} $size={size} $inset={inset} aria-hidden />
      ))}
    </>
  );
}
