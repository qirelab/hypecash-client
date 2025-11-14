import { Box, BoxProps, styled } from '@mui/material';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  height: '100%',
  width: '100%',
  gap: 10,
  padding: '20px',
  '@media (width <= 1094px)': {
    padding: 0,
  },
  '@media (width < 690px)': {
    flexDirection: 'column',
  },
}));


export const StyledBlock = styled(Box)<BoxProps>(() => ({
  position: 'relative',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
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

export type TopWins = {
  avatarUrl: string;
  balance: number;
  name: string;
  userUid: string;
  winsLast24h: number;
}[];

export type DailyBonusLadder = {
  dailyBonusLadder: {
    topWins: TopWins,
  };
  hasCashedOutToday: boolean;
  isAvailable: boolean;
};

export type ClaimDailyLadder = {
  rewardAmount: number;
  action: 'claim' | 'double';
  isDoubled: boolean;
}

export type ClaimDailyBody = {
  action: 'claim' | 'double';
  amount: number;
}
