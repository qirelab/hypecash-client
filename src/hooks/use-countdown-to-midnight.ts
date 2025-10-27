import { useEffect, useRef, useState } from 'react';
import { getTimeUntilMidnight } from '@/utils/serverUtils';

const formatTime = (num: number) => num.toString().padStart(2, '0');

export const useCountdownToMidnight = (serverTime?: string, onMidnight?: () => void) => {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilMidnight(serverTime));
  const rafId = useRef<number | null>(null);
  const lastTick = useRef(performance.now());
  const offsetRef = useRef<number>(serverTime ? new Date(serverTime).getTime() - Date.now() : 0);

  useEffect(() => {
    const tick = (now: number) => {
      if (now - lastTick.current >= 1000) {
        const currentServerTime = new Date(Date.now() + offsetRef.current);
        const next = getTimeUntilMidnight(currentServerTime.toISOString());

        setTimeLeft(next);

        if (next.hours === 0 && next.minutes === 0 && next.seconds === 0) {
          onMidnight?.();
        }

        lastTick.current = now;
      }
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [onMidnight, serverTime]);
  
  const formatted = `${formatTime(timeLeft.hours)}:${formatTime(timeLeft.minutes)}:${formatTime(timeLeft.seconds)}`;
  return { ...timeLeft, formatted };
};