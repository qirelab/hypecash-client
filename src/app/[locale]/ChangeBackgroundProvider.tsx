'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setBackgroundState } from '@/store/slice/background';
import BackgroundPages from '@/store/static/BackgroundPages.json';
import { usePathname } from '@/i18n/routing';

export function ChangeBackgroundProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dispatch = useDispatch();
  useEffect(() => {
    const { color, image } = BackgroundPages.find((item) => item.path === pathname) || BackgroundPages[0];
    dispatch(setBackgroundState({ color, image }));
  }, [pathname]);

  return (
    <>{children}</>
  );
}