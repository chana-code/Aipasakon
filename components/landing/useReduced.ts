import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Reduced-motion preference that is always false on the first render. The server cannot
 * know the setting, so reading it straight away makes the two renders disagree and React
 * throws the page away and rebuilds it.
 */
export function useReduced(): boolean {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready && !!reduce;
}
