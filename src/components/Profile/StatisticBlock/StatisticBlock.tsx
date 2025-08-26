import { Box, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import Icon from '@/components/Common/Icon/Icon';
import { StatisticBlockProps, StyledIconContainer, StyledSubtitle } from './StatisticBlock.styles';

const StatisticBlock: React.FC<StatisticBlockProps> = ({
  title, subtitle, icon,
}) => {
  const t = useTranslations();
  return (
    <Box display="flex" gap="10px">
      <StyledIconContainer>
        <Icon name={icon} size="24px" fill="#91FF4D" />
      </StyledIconContainer>
      <Box display="flex" flexDirection="column">
        <Typography variant="h6" fontWeight={900} lineHeight="27px">{title}</Typography>
        <StyledSubtitle color="primary.light">{t(subtitle)}</StyledSubtitle>
      </Box>
    </Box>
  );
};

export default StatisticBlock;
