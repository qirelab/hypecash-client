'use client';
import { Box } from '@mui/material';
import { useSession } from '@/hooks/use-session';
import { StyledIframe } from './page.styles';

export default function BitlabPage() {
  const { user } = useSession();
  return (
    <Box component="main" display="flex" width="100%" height="100%" flex="1">
      {user &&
        <StyledIframe src={`https://web.bitlabs.ai/?uid=${user.uid}&token=${process.env.NEXT_PUBLIC_BITLABS_API_KEY}`} />
      }
    </Box>
  );
}