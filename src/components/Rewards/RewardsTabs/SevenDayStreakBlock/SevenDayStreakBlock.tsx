'use client';
import React, { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useCountdownToMidnight } from '@/hooks/use-countdown-to-midnight';
import StepsLineBlock from './StepsLineBlock/StepsLineBlock';
import {
  StyledAmountMoney,
  StyledBlockContainer,
  StyledClaimButton,
  StyledHeaderText,
  StyledLinearProgress,
} from './SevenDayStreakBlock.styles';

const SevenDayStreakBlock: React.FC = () => {
  const t = useTranslations();
  const { formatted: formattedTime } = useCountdownToMidnight();
  const currentAmount = 100;
  const minAmount = 1000;
  const progress = useMemo(() => {
    return Math.min((currentAmount / minAmount) * 100, 100);
  }, [currentAmount, minAmount]);
  return (
    <StyledBlockContainer>
      <StyledHeaderText>
        {t('earn_daily_to_keep')}
      </StyledHeaderText>
      <StepsLineBlock currentDay={5} completed={false} />
      <Box display="flex" flexDirection="column" width="100%" gap="10px">
        <StyledLinearProgress variant="determinate" value={progress} />
        <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
          <StyledAmountMoney><span>${currentAmount / 1000}</span>/${minAmount / 1000}</StyledAmountMoney>
          <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">{formattedTime}</Typography>
        </Box>
      </Box>
      <StyledClaimButton
        texttransform="uppercase"
        variant="contained"
        color="success"
        borderradius="8px"
      >
        {t('claim')} ${300 / 1000}
      </StyledClaimButton>
    </StyledBlockContainer>
  );
};

export default SevenDayStreakBlock;
