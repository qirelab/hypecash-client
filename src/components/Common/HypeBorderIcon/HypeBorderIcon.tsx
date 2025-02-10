'use client';
import React from 'react';
import { HypeBorderIconProps, StyledBoxIconPopup } from './HypeBorderIcon.styles';

const HypeBorderIcon: React.FC<HypeBorderIconProps> = ({ icon }) => {
  return <StyledBoxIconPopup>{icon}</StyledBoxIconPopup>;
};

export default HypeBorderIcon;
