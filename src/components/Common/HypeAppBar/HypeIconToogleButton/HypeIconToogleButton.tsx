'use client';

import React from 'react';
import { HypeIconToggleButtonProps, StyledHypeButton } from './HypeIconToogleButton.styles';

const HypeIconToogleButton: React.FC<HypeIconToggleButtonProps> = ({ icon, isActive, ...props }) => {

  return (
    <StyledHypeButton
      active={isActive}
      startIcon={
        React.createElement(icon, {
          size: '32px',
          fill: isActive ? '#91FF4D' : '#A7B1F4',
        })
      }
      color="secondary"
      variant="contained"
      borderradius="10px"
      {...props}
    />
  );
};

export default HypeIconToogleButton;
