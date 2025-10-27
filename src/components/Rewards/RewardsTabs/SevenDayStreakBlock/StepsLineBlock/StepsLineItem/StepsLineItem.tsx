'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { Point, PointGift } from '@/icons';
import { useUtils } from '@/utils/utils';
import { StepsLineItemProps } from './StepsLineItem.styles';

const StepsLineItem: React.FC<StepsLineItemProps> = ({ day, rewardCoins, randomReward, active, ...props }) => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  const value = rewardCoins / 1000;
  const formatted = value % 1 === 0 ? value.toString() : value.toFixed(2);
  return (
    <Box display="flex" flexDirection="column" gap="10px" alignItems="center" {...props}>
      <Typography fontWeight={500} fontSize="14px" color="#A7B1F4" whiteSpace="nowrap">
        {capitalize(t('day'))} {day}
      </Typography>
      <Typography fontWeight={700} fontSize="16px" whiteSpace="nowrap" color={randomReward ? '#EFC045' : '#FFF'}>
        {randomReward ? t('up_to', { amount: formatted }) : `$${formatted}`}
      </Typography>
      {randomReward && <PointGift />}
      {!randomReward && <Point active={active} />}
    </Box>
  );
};

export default StepsLineItem;
