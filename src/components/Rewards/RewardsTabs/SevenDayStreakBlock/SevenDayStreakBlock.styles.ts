import { Box, BoxProps, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px 50px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  gap: '20px',
  '@media (width <= 1024px)': {
    padding: '20px 25px',
  },
  '@media (width <= 375px)': {
    padding: '20px 16px',
  },
}));

export const StyledLinearProgress = styled(HypeLinearProgress)(() => ({
  width: '100%',
}));

export const StyledHeaderText = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '24px',
  color: '#FFF',
  textAlign: 'center',
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledAmountMoney = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '16px',
  color: '#FFF',
  '& > span': {
    color: '#91FF4D',
  },
}));

export const StyledClaimButton = styled(HypeButton)(() => ({
  width: '100%',
  maxWidth: '665px',
  height: '68px',
  '@media (width <= 1024px)': {
    height: '48px',
    maxWidth: '536px',
  },
}));

export const StyledLoadingContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  width: '100%',
  height: '329px',
  '@media (width <= 1024px)': {
    height: '303px',
  },
  '@media (width <= 640px)': {
    height: '400px',
  },
}));

export interface SevenDaysStreakProgress {
  day: number;
  balance: number;
  lastCompletedAt: Date | null;
  earnedToday: number;
  serverTime: string;
}

export interface ClaimSevenDaysStreak {
  claimedAmount: number;
}