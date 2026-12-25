import type { ReactNode } from 'react';
import styled from 'styled-components';
import { useInView } from '@/shared/hooks/useInView';

const Box = styled.div<{ $shown: boolean; $delay: number }>`
  height: 100%;
  opacity: ${({ $shown }) => ($shown ? 1 : 0)};
  transform: ${({ $shown }) => ($shown ? 'none' : 'translateY(24px)')};
  transition: opacity 600ms ease, transform 600ms ease;
  transition-delay: ${({ $delay }) => $delay}ms;
`;

/** Fades its content up the first time it is scrolled into view. */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Box ref={ref} $shown={inView} $delay={delay}>
      {children}
    </Box>
  );
}
