import { Box, styled, Typography } from '@mui/material';

export interface Statistic {
  earning: number;
  last30days: number;
  countUserReffer: number;
  countCompletedOffers: number;
}

export interface ProfileData {
  name: string;
  avatarUrl?: string;
  createdAt: Date;
  level: number;
  progress: number;
  coinsToLevelUp: number;
  statistic: Statistic;
}

export const StyledProfileContainer = styled(Box)(() => ({
  padding: '40px',
  backgroundColor: '#4D54924D',
  height: '100%',
  borderRadius: '20px 20px 0 0',
  '@media (width < 1024px)': {
    padding: '20px 16px',
    borderRadius: '0',
  },
}));

export const StyledHeaderContainer = styled(Box)(() => ({
  display: 'grid',
  marginBottom: '40px',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '20px',
  '@media (width < 610px)': {
    gridTemplateColumns: '1fr',
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media (width < 1024px)': {
    fontSize: '20px',
    lineHeight: '27px',
  },
}));