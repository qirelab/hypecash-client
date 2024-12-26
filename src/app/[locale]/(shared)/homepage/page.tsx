'use client';
import { Box } from '@mui/material';
import HeaderBlock from '@/components/HomePage/HeaderBlock/HeaderBlock';
import HeaderTitle from '@/components/HomePage/HeaderBlock/HeaderTitle/HeaderTitle';
import AuthBlock from '@/components/Auth/AuthBlock';

export default function HomePage() {
  return (
    <Box display="flex" gap="80px" flexDirection="column" marginRight="40px">
      <HeaderTitle />
      <Box display="flex" flexDirection="row" justifyContent="space-between">
        <AuthBlock />
        <HeaderBlock />
      </Box>
    </Box>
  );
}