'use client';
import { Box } from '@mui/material';
import { useSession } from '@/hooks/use-session';
import { StyledIframe } from './page.styles';

export default function BitlabPage() {
  const { user } = useSession();
  return (
    <Box component="main" display="flex" width="100%" height="100%" flex="1">
      {user &&
        <StyledIframe src={`https://web.bitlabs.ai/?uid=${user.uid}&token=454ab819-a0a2-4c93-9bc5-7b7cf6328d8f`} />
      }
    </Box>
  );
}