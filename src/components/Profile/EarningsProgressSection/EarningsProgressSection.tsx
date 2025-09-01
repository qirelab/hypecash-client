import React from 'react';
import { Box } from '@mui/material';
import { StyledEarningsProgressTabletBlock, StyledEarningsProgressWithTabsBlock } from './EarningsProgressSection.styles';

const EarningsProgressSection: React.FC = () => {
  return (
    <Box width="100%">
      <StyledEarningsProgressWithTabsBlock />
      <StyledEarningsProgressTabletBlock />
    </Box>
  );
};

export default EarningsProgressSection;