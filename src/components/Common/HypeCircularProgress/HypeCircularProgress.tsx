'use client';
import React from 'react';
import { BoxProps } from '@mui/material';
import { StyledCircularProgress, StyledCircularContainer } from './HypeCircularProgress.styles';

const HypeCircularProgress: React.FC<BoxProps> = ({ ...props }) => {
  return (
    <StyledCircularContainer {...props} position="relative" display="flex" justifyContent="center" alignItems="center">
      <StyledCircularProgress
        size="95%"
        thickness={3}
      />
    </StyledCircularContainer>
  );
};

export default HypeCircularProgress;
