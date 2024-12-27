'use client';
import { useEffect, useState } from 'react';
import { Box, BoxProps, CircularProgress } from '@mui/material';
import { usePathname, useRouter } from '@/i18n/routing';
import { useSession } from '@/hooks/use-session';

const WithoutAuth: React.FC<BoxProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();

  useEffect(() => {
    if (pathname.includes('/') && status !== 'unauthenticated') {
      if (status === 'authenticated') {
        router.push('/dashboard/offers');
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
        <CircularProgress />
      </Box>
    ) : (
      <>{children}</>
    )
  );
};

export default WithoutAuth;
