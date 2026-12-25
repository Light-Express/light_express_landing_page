import { breakpoints } from './tokens';

export const media = (breakpoint: keyof typeof breakpoints) =>
  `@media (min-width: ${breakpoints[breakpoint]})`;
