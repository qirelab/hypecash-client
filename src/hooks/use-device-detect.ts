import { useEffect, useState } from 'react';

export function useDeviceDetect() {
  const [isMobile, setIsMobile] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;

    const ua = navigator.userAgent || navigator.vendor;

    const android = /Android/i.test(ua);
    const ios = /iPhone|iPad|iPod/i.test(ua);
    const mobile = android || ios || /Mobi/i.test(ua);
    const desktop = !mobile;

    setIsAndroid(android);
    setIsIOS(ios);
    setIsMobile(mobile);
    setIsDesktop(desktop);
  }, []);

  return { isMobile, isAndroid, isIOS, isDesktop };
}
