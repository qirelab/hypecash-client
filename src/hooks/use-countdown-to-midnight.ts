import { useEffect, useRef, useState } from 'react';
import { getTimeUntilMidnight } from '@/utils/serverUtils';

const formatTime = (num: number) => num.toString().padStart(2, '0');

export const useCountdownToMidnight = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilMidnight());
  const rafId = useRef<number | null>(null);
  const lastTick = useRef(performance.now());

  useEffect(() => {
    const tick = (now: number) => {
      if (now - lastTick.current >= 1000) {
        setTimeLeft(getTimeUntilMidnight());
        lastTick.current = now;
      }
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const formatted = `${formatTime(timeLeft.hours)}:${formatTime(timeLeft.minutes)}:${formatTime(timeLeft.seconds)}`;

  return { ...timeLeft, formatted };
};