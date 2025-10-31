'use client';
import { BoxProps } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';
import LeftTabletMenu from '../LeftTabletMenu/LeftTabletMenu';
import ChatDrawer from '../Chat/ChatDrawer';
import { StyledContainer } from './MainLayout.styles';

const MainLayout: React.FC<BoxProps> = ({ children, ...props }) => {
  const open = useSelector((state: RootState) => state.chat.open);

  return (
    <>
      <StyledContainer {...props} chatOpen={open}>
        <HypeAppBar />
        <LeftNavBar />
        <LeftTabletMenu />
        <ChatDrawer open={open} />
        {children}
        <Footer />
      </StyledContainer>
    </>
  );
};

export default MainLayout;
