'use client';
import { useEffect, useState } from 'react';
import { Box, BoxProps, CircularProgress } from '@mui/material';
import { usePathname, useRouter } from '@/i18n/routing';
import { useSession } from '@/hooks/use-session';

const WithAuth: React.FC<BoxProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();
  const restrictedPaths = ['/offers', '/profile', '/earn', '/leaderboard', '/surveys', '/rewards', '/affiliates'];

  useEffect(() => {
    if (restrictedPaths.some(path => pathname.includes(path)) && status !== 'authenticated') {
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
        <CircularProgress />
      </Box>
    ) : (
      <>{children}</>
    )
  );
};

export default WithAuth;
