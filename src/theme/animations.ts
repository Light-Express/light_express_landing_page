import { keyframes } from 'styled-components';

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

export const ripple = keyframes`
  0% { transform: scale(1); opacity: 0.6; }
  100% { transform: scale(2.8); opacity: 0; }
`;

export const glowPulse = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
`;

export const flicker = keyframes`
  0%, 100% { opacity: 1; }
  42% { opacity: 1; }
  45% { opacity: 0.15; }
  48% { opacity: 1; }
  52% { opacity: 0.3; }
  56% { opacity: 1; }
`;

/** For the main headline: it moves but stays visible, so the browser can count it as painted at once. */
export const slideUp = keyframes`
  from { transform: translateY(16px); }
  to { transform: translateY(0); }
`;
