'use client';
import React from 'react';
import { HypeButtonProps, StyledHypeButton } from './HypeButton.styles';

const HypeButton: React.FC<HypeButtonProps> = ({ children, ...props }) => {
  return (
    <StyledHypeButton {...props}>
      {children}
    </StyledHypeButton>
  );
};

export default HypeButton;