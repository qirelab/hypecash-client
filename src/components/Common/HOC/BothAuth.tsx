'use client';
import { useEffect, useState } from 'react';
import { Box, BoxProps, CircularProgress } from '@mui/material';
import { usePathname } from '@/i18n/routing';
import { useSession } from '@/hooks/use-session';

const BothAuth: React.FC<BoxProps> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const { status } = useSession();

  useEffect(() => {
    setLoading(pathname.includes('/earn') && status === 'loading');
  }, [pathname, status]);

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

export default BothAuth;
