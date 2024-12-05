'use client';
import React from 'react';
import { HypeCardProps, StyledCard } from './HypeCard.styles';

const HypeCard: React.FC<HypeCardProps> = ({ children, ...props }) => {
  return (
    <StyledCard {...props}>
      {children}
    </StyledCard>
  );
};

export default HypeCard;