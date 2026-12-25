import { useId } from 'react';
import styled from 'styled-components';
import { flicker, glowPulse } from '@/theme';

/* The logo mark from the mobile app (assets/brand/logo-mark.svg), drawn inline so its parts can move. */
const ARCS = [
  'M250 330 L300 300 L285 262 L345 236',
  'M190 520 L238 500 L214 462 L262 440 L236 404',
  'M772 330 L722 300 L740 262 L680 236',
  'M834 520 L786 500 L810 462 L762 440 L788 404',
  'M236 760 L290 742 L268 708 L322 688',
  'M788 760 L734 742 L756 708 L702 688',
  'M430 196 L470 226 L452 252 L500 262',
  'M600 820 L560 792 L580 768 L530 754',
];

const Svg = styled.svg`
  overflow: visible;

  .halo { animation: ${glowPulse} 2.4s ease-in-out infinite; }
  .arc { animation: ${flicker} 2.6s linear infinite; }
  .arc:nth-of-type(3n) { animation-delay: -0.9s; }
  .arc:nth-of-type(3n + 1) { animation-delay: -1.7s; }
`;

export function BoltEmblem({ size }: { size: number }) {
  const id = useId();
  return (
    <Svg width={size} height={size} viewBox="100 100 824 824" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}halo`}>
          <stop offset="0.45" stopColor="#A6D82E" stopOpacity="0.55" />
          <stop offset="1" stopColor="#A6D82E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle className="halo" cx="512" cy="512" r="380" fill={`url(#${id}halo)`} />
      <g fill="none" stroke="#A6D82E" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        {ARCS.map((d) => (
          <path key={d} className="arc" d={d} />
        ))}
      </g>
      <rect x="302" y="302" width="420" height="420" rx="134" fill="#A6D82E" />
      <rect x="302" y="302" width="420" height="420" rx="134" fill={`url(#${id}sheen)`} />
      <path d="M560 316 L412 548 H500 L464 708 L612 474 H524 Z" fill="#1F2633" />
    </Svg>
  );
}
