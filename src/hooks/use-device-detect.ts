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
    const platform = navigator.platform;

    const uaAndroid = /Android/i.test(ua);
    const uaIOS = /iPhone|iPad|iPod/i.test(ua);
    const uaMobile = uaAndroid || uaIOS || /Mobi/i.test(ua);

    const platformIsDesktop = /Win|Mac|Linux/i.test(platform);

    const android = uaAndroid && !platformIsDesktop;
    const ios = uaIOS && !platformIsDesktop;
    const mobile = android || ios || (uaMobile && !platformIsDesktop);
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
