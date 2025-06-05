'use client';
import { BoxProps } from '@mui/material';
import React from 'react';
import LeftNavBar from '../LeftNavBar/leftNavBar';
import HypeAppBar from '../Common/HypeAppBar/HypeAppBar';
import Footer from '../Footer/Footer';
import { StyledContainer } from './MainLayout.styles';

const MainLayout: React.FC<BoxProps> = ({ children, ...props }) => {
  return (
    <>
      <HypeAppBar />
      <StyledContainer {...props}>
        <LeftNavBar />
        {children}
      </StyledContainer>
      <Footer />
    </>
  );
};

export default MainLayout;