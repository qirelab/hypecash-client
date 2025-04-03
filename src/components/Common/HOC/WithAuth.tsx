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

  useEffect(() => {
    console.log('сработала проверка');
    console.log(/\/dashboard/.test(pathname));
    console.log(status);
    if (/\/dashboard/.test(pathname) && status !== 'authenticated') {
      if (status === 'unauthenticated') {
        console.log('////');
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
