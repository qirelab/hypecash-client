import { useEffect, useState } from 'react';

export function useDeviceDetect() {
  const [isMobile, setIsMobile] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [desktopOS, setDesktopOS] = useState<'macos' | 'windows' | 'linux' | 'unknown'>('unknown');

  useEffect(() => {
    if (typeof navigator === 'undefined') return;

    const ua = navigator.userAgent || navigator.vendor;

    const android = /Android/i.test(ua);
    const ios = /iPhone|iPad|iPod/i.test(ua);
    const mobile = android || ios || /Mobi/i.test(ua);
    const desktop = !mobile;
    const deskOS = /Mac/i.test(ua) ? 'macos' : /Win/i.test(ua) ? 'windows' : /Linux/i.test(ua) ? 'linux' : 'unknown';

    setIsAndroid(android);
    setIsIOS(ios);
    setIsMobile(mobile);
    setIsDesktop(desktop);
    setDesktopOS(deskOS);
  }, []);

  return { isMobile, isAndroid, isIOS, isDesktop, desktopOS };
}
