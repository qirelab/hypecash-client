'use client';
import { BoxProps } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';
import LeftTabletMenu from '../LeftTabletMenu/LeftTabletMenu';
import ChatDrawer from '../Chat/ChatDrawer';
import { StyledContainer } from './MainLayout.styles';

const MainLayout: React.FC<BoxProps> = ({ children, ...props }) => {
  const { width } = useBreakpoint();
  const open = useSelector((state: RootState) => state.chat.open);
  const temporaryDrawer = open && width <= 1458;

  return (
    <>
      <StyledContainer {...props} chatOpen={open} tmpDrawer={temporaryDrawer}>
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
