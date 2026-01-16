'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { AxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useCountdownToMidnight } from '@/hooks/use-countdown-to-midnight';
import { handleSevenDaysStreakClaimMoney, handleUserSevenDaysStreak } from '@/api/rewards';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { protectedFetch } from '@/api/base';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import StepsLineBlock from './StepsLineBlock/StepsLineBlock';
import {
  SevenDaysStreakProgress,
  StyledAmountMoney,
  StyledBlockContainer,
  StyledClaimButton,
  StyledHeaderText,
  StyledLinearProgress,
  StyledLoadingContainer,
} from './SevenDayStreakBlock.styles';

const DAILY_MINIMUM_EARN = 1000;

// only for test, must be deleted
const handleTestSevenDaysStreakClaim = (action: string) => {
  return protectedFetch.get('rewards/seven-days-streak/test?action=' + action);
};
////////////////////////////////
const SevenDayStreakBlock: React.FC = () => {
  const t = useTranslations();
  const [progressData, setProgressData] = useState<SevenDaysStreakProgress | null>(null);
  const [loading, setLoading] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const completed = useMemo(() => {
    if (!progressData || !progressData.lastCompletedAt) return false;
    const last = new Date(progressData.lastCompletedAt);
    const startOfToday = new Date();
    startOfToday.setUTCHours(0, 0, 0, 0);
    return last >= startOfToday;
  }, [progressData]);

  const progress = useMemo(() => {
    if (!progressData) return;
    return Math.min((progressData.earnedToday / DAILY_MINIMUM_EARN) * 100, 100);
  }, [progressData, DAILY_MINIMUM_EARN]);

  const fetchSevenDaysStreakProgress = async () => {
    try {
      if (loading) return;
      setLoading(true);
      const response = await handleUserSevenDaysStreak();
      setProgressData(response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClaimMoney = async () => {
    try {
      if (claiming) return;
      setClaiming(true);
      await handleSevenDaysStreakClaimMoney();
      await fetchSevenDaysStreakProgress();
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    } finally {
      setClaiming(false);
    }
  };

  useEffect(() => {
    fetchSevenDaysStreakProgress();
  }, []);

  const { formatted: formattedTime } = useCountdownToMidnight(progressData?.serverTime, fetchSevenDaysStreakProgress);

  if (loading || !progressData) {
    return (
      <StyledLoadingContainer>
        <HypeCircularProgress width="50px" height="50px" />
      </StyledLoadingContainer>
    );
  }

  // only for test, must be deleted
  const handleTest = async (action: string) => {
    try {
      setLoading(true);
      await handleTestSevenDaysStreakClaim(action);
      await fetchSevenDaysStreakProgress();
      setLoading(false);
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };
  ///////////////////////////////////
  return (
    <StyledBlockContainer>
      <StyledHeaderText>
        {t('earn_daily_to_keep')}
      </StyledHeaderText>
      <StepsLineBlock currentDay={progressData.day} completed={completed} />
      <Box display="flex" flexDirection="column" width="100%" gap="10px">
        <StyledLinearProgress variant="determinate" value={progress} />
        <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
          <StyledAmountMoney><span>${progressData.earnedToday / 1000}</span>/${DAILY_MINIMUM_EARN / 1000}</StyledAmountMoney>
          <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">{formattedTime}</Typography>
        </Box>
      </Box>
      <StyledClaimButton
        texttransform="uppercase"
        variant="contained"
        color="success"
        borderradius="8px"
        onClick={() => handleClaimMoney()}
        disabled={progressData.balance <= 0}
        loading={claiming}
      >
        {t('claim')} ${progressData.balance / 1000}
      </StyledClaimButton>
      {/* // only for test, must be deleted */}
      <Box width="100%" display="flex" gap="10px">
        <HypeButton onClick={() => handleTest('reset')}>Сбросить прогресс</HypeButton>
        <HypeButton onClick={() => handleTest('next')}>Перейти на новый день</HypeButton>
        <HypeButton onClick={() => handleTest('complete')}>Выполнить день</HypeButton>
      </Box>
      {/* /////////////////////////////////////// */}
    </StyledBlockContainer>
  );
};

export default SevenDayStreakBlock;
