'use client';
import { Box } from '@mui/material';
import { useSession } from '@/hooks/use-session';
import { StyledIframe } from './page.styles';

export default function BitlabPage() {
  const { user } = useSession();
  return (
    <Box component="main" display="flex" width="100%" height="100%" flex="1">
      {user &&
        <StyledIframe src={`https://notik.me/coins?api_key=${process.env.NEXT_PUBLIC_NOTIK_API_KEY}
        &pub_id=${process.env.NEXT_PUBLIC_NOTIK_PUB_ID}
        &app_id=${process.env.NEXT_PUBLIC_NOTIK_APP_ID}
        &user_id=${user.uid}`} />
      }
    </Box>
  );
}