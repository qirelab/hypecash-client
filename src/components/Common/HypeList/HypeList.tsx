'use client';

import { ListItemButtonProps } from '@mui/material';
import React from 'react';
import { HypeListButtonProps, StyledListButton } from './HypeList.styles';

const HypeListButton: React.FC<ListItemButtonProps & HypeListButtonProps> = ({ children, ...props }) => {
  return (
    <StyledListButton {...props}>
      {children}
    </StyledListButton>
  );
};

export default HypeListButton;