'use client';
import { Box, BoxProps } from '@mui/material';
import React from 'react';
import { useAuthStore } from '@/hooks/use-auth-store';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';

const MainLayout: React.FC<BoxProps> = ({ children, ...props }) => {
  const { user } = useAuthStore();
  const { name, avatarUrl, statistic: { earnings: { earning } } } = user!;
  return (
    <>
      <HypeAppBar
        name={name}
        money={earning}
        icon={avatarUrl}
      />
      <Box {...props} position="relative" marginLeft="256px" flexGrow={1}>
        <LeftNavBar />
        {children}
      </Box>
      <Footer />
    </>
  );
};

export default MainLayout;
