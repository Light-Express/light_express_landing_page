import { useEffect } from 'react';

/** The sections do not exist yet when the browser first looks for "#features", so look again after render. */
export function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, []);

  return null;
}
