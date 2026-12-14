import { createContext, useContext, useEffect, useState } from 'react';

const MotionContext = createContext({
  reducedMotion: false,
  paused: false,
  togglePaused: () => {},
});

export function MotionProvider({ children }) {
  const [systemReduced, setSystemReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setSystemReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motionPaused = paused ? 'true' : 'false';
  }, [paused]);

  const togglePaused = () => setPaused((p) => !p);
  const reducedMotion = systemReduced || paused;

  return (
    <MotionContext.Provider value={{ reducedMotion, paused, togglePaused }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
