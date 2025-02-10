'use client';
import React from 'react';
import { CircularProgress } from '@mui/material';
import { HypeButtonProps, StyledHypeButton } from './HypeButton.styles';

const HypeButton: React.FC<HypeButtonProps> = ({ startIcon, endIcon, isLoading = false, children, ...props }) => {
  return (
    <StyledHypeButton
      {...props}
      startIcon={!isLoading ? startIcon : null}
      endIcon={!isLoading ? endIcon : null}
    >
      {isLoading ? <CircularProgress size={30} /> : children}
    </StyledHypeButton>
  );
};


export default HypeButton;