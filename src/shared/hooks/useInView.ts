import { useEffect, useRef, useState } from 'react';

/** Becomes true the first time the element scrolls into view, then stays true. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  // Without IntersectionObserver, show everything rather than leave it hidden.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  return { ref, inView };
}
