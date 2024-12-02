import React from 'react';
import { HypeChipProps, StyledHypeChip } from './HypeChip.styles';

const HypeChip: React.FC<HypeChipProps> = (props) => {
  return <StyledHypeChip {...props} />;
};

export default HypeChip;
