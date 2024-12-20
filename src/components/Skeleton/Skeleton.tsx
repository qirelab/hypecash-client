'use client';
import { Box, BoxProps } from '@mui/material';
import React from 'react';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';

const Skeleton: React.FC<BoxProps> = ({ children, ...props }) => {
  return (
    <>
      <HypeAppBar
        handleChat={() => console.log('Chat')}
        handleNotification={() => console.log('Notification')}
        isUserLogged={true}
        name="Nikita"
        money={1234.34}
        icon="/images/logo.png"
      />
      <Box {...props} position="relative" marginLeft="256px" flexGrow={1}>
        <LeftNavBar />
        {children}
      </Box>
      <Footer />
    </>
  );
};

export default Skeleton;
