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
  const restrictedPaths = [
    '/', '/paypal', '/bitcoin', '/ethereum', '/litecoin', '/dogecoin', '/amazon',
    '/visa', '/google-play', '/apple', '/netflix', '/spotify', '/zalando',
    '/steam', '/playstation', '/xbox', '/nintendo', '/blizzard', '/uber-eats',
    '/doordash', '/just-eat', '/minecraft', '/cs2', '/fortnite', '/roblox',
    '/league-of-legends', '/valorant', '/bank-transfer', '/stake', '/airtm',
  ];

  useEffect(() => {
    if (restrictedPaths.some(path => pathname.includes(path)) && status !== 'unauthenticated') {
      if (status === 'authenticated') {
        router.push('/earn');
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
