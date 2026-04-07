import { useEffect, useState } from 'react';

export function useBreakpoint() {
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setIsTablet(window.innerWidth <= 1024);
      setIsDesktop(window.innerWidth > 1024);
      setWidth(window.innerWidth);
    };
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { isTablet, isDesktop, width };
}
