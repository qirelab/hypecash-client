'use client';
import { Box, BoxProps } from '@mui/material';
import React from 'react';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';

const MainLayout: React.FC<BoxProps> = ({ children, ...props }) => {
  return (
    <>
      <HypeAppBar />
      <Box {...props} position="relative" marginLeft="256px" flexGrow={1}>
        <LeftNavBar />
        {children}
      </Box>
      <Footer />
    </>
  );
};

export default MainLayout;
