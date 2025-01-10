import { Box, Typography } from '@mui/material';
import React from 'react';
import Icon from '@/components/Common/Icon/Icon';
import { StatisticBlockProps, StyledIconContainer } from './StatisticBlock.styles';

const StatisticBlock: React.FC<StatisticBlockProps> = ({
  title, subtitle, icon,
}) => {
  return (
    <Box display="flex" gap="10px">
      <StyledIconContainer>
        <Icon name={icon} size="24px" fill="#91FF4D" />
      </StyledIconContainer>
      <Box display="flex" flexDirection="column" justifyContent="space-between">
        <Typography variant="h6" fontWeight={900}>{title}</Typography>
        <Typography variant="subtitle1" fontWeight={500} color="primary.light">{subtitle}</Typography>
      </Box>
    </Box>
  );
};

export default StatisticBlock;
