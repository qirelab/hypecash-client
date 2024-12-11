'use client';
import React from 'react';
import { HypeCardProps, StyledBackgroundContainer, StyledCard } from './HypeCard.styles';

const HypeCard: React.FC<HypeCardProps> = ({ children, ...props }) => {
  return (
    <StyledBackgroundContainer>
      <StyledCard {...props}>
        {children}
      </StyledCard>
    </StyledBackgroundContainer>
  );
};

export default HypeCard;