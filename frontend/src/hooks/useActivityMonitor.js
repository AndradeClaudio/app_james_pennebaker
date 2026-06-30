import { useEffect, useRef } from 'react';
import { playAnnoyingSound, stopAnnoyingSound } from '../utils/audioAlert';

export function useActivityMonitor(isActive) {
  const lastTypedAtRef = useRef(Date.now());
  const intervalRef = useRef(null);

  const registerActivity = () => {
    lastTypedAtRef.current = Date.now();
    stopAnnoyingSound();
  };

  useEffect(() => {
    if (!isActive) {
      stopAnnoyingSound();
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    lastTypedAtRef.current = Date.now(); // reset when activated
    
    intervalRef.current = setInterval(() => {
      const timeSinceLastType = Date.now() - lastTypedAtRef.current;
      if (timeSinceLastType > 5000) {
        playAnnoyingSound();
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      stopAnnoyingSound();
    };
  }, [isActive]);

  return { registerActivity };
}
