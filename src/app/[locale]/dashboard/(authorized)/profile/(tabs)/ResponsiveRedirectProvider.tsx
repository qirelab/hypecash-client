'use client';
import { useLayoutEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';

export function ResponsiveRedirectProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        router.push('/dashboard/profile');
        setLoading(true);
      } else {
        setLoading(false);
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <>
      {loading ?
        <Box width="100%" display="flex" justifyContent="center" flex={1} alignItems="center" bgcolor="rgba(77, 84, 146, 0.3)">
          <HypeCircularProgress width="50px" height="50px" />
        </Box> :
        children
      }
    </>
  );
}