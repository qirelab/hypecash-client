'use client';
import React from 'react';
import { HypeTooltipProps, StyledTooltip } from './HypeTooltip.styles';

const HypeTooltip: React.FC<HypeTooltipProps> = ({ children, variant, ...props }) => {
  return (
    <StyledTooltip {...props} variant={variant}>
      {children}
    </StyledTooltip>
  );
};

export default HypeTooltip;
