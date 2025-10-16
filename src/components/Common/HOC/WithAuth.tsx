'use client';
import { useEffect, useState } from 'react';
import { Box, BoxProps } from '@mui/material';
import { usePathname, useRouter } from '@/i18n/routing';
import { useSession } from '@/hooks/use-session';
import HypeCircularProgress from '../HypeCircularProgress/HypeCircularProgress';

const WithAuth: React.FC<BoxProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();

  useEffect(() => {
    if (/\/dashboard/.test(pathname) && status !== 'authenticated') {
      if (status === 'unauthenticated') {
        router.push('/');
      } else {
        setLoading(true);
      }
    } else {
      setLoading(false);
    }
  }, [router, pathname, status]);

  return (
    loading ? (
      <Box display="flex" alignItems="center" justifyContent="center" width="100vw" height="100vh">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    ) : (
      <>{children}</>
    )
  );
};

export default WithAuth;
