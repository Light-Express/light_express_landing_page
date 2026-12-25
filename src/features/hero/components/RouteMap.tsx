import styled, { keyframes, useTheme } from 'styled-components';

/* Drawn at a fixed size (the mockup never resizes), so the rider and the line share coordinates. */
const WIDTH = 212;
const HEIGHT = 64;
const ROUTE = 'M12 50 C 46 50, 48 18, 88 22 S 140 56, 200 14';

const travel = keyframes`
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
`;

const Map = styled.div`
  position: relative;
  width: ${WIDTH}px;
  height: ${HEIGHT}px;
`;

/* The resting offset-distance is where the rider stays when motion is reduced. */
const Rider = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  border: 3px solid ${({ theme }) => theme.colors.solid};
  box-shadow: ${({ theme }) => theme.glow};
  offset-path: path('${ROUTE}');
  offset-distance: 45%;
  animation: ${travel} 5s linear infinite;
`;

/** A small route with a rider travelling along it. */
export function RouteMap() {
  const theme = useTheme();

  return (
    <Map aria-hidden="true">
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        <path d={ROUTE} fill="none" stroke={theme.colors.accent} strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
        <circle cx="12" cy="50" r="6" fill={theme.colors.textPrimary} />
        <circle cx="200" cy="14" r="6" fill={theme.colors.accent} />
      </svg>
      <Rider data-testid="rider" />
    </Map>
  );
}
