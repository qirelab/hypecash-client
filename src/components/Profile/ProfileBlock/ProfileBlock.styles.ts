import { Box, BoxProps, styled } from '@mui/material';

export const StyledProfileInfoContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '20px',
  '@media (width < 610px)': {
    gridTemplateColumns: '1fr',
  },
}));

export const StyledLoadingContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '195px',
  '@media (width <= 1024px)': {
    height: '262px',
  },
}));

export interface ProfileStatistic {
  earning: number;
  last30days: number;
  countUserReffer: number;
  countCompletedOffers: number;
  progress: number;
  coinsToLevelUp: number;
  level: number;
}