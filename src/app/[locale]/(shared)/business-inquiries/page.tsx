'use client';
import { Box, Typography } from '@mui/material';
import { useRouter } from '@/i18n/routing';


export default function UiPage() {
  const router = useRouter();
  if (process.env.NEXT_PUBLIC_FEATURE_X_ENABLED !== 'true') {
    router.replace('/');
    return null;
  }
  return (
    <Box className="bg-darkblue-700">
      <Typography fontSize={32} fontWeight={900}>Business inquiries</Typography>
    </Box>
  );
}