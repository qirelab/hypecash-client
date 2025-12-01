import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledStatsContainer = styled(Box)<BoxProps>(() => ({
  flex: '1',
  display: 'flex',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  flexDirection: 'column',
  justifyContent: 'space-between',
}));

export const StyledTypographySubtitle = styled(Typography)(() => ({
  fontWeight: '500',
  fontSize: '16px',
  color: '#A7B1F4',
  '@media (width <= 1200px)': {
    fontSize: '14px',
  },
}));

export const StyledStatisticCard = styled(Box)(() => ({
  display: 'flex',
  flex: '1 1 50%',
  gap: '10px',
  '@media (width <= 1024px)': {
    flexBasis: '100%',
  },
}));

export const StyledBackgroundStatistic = styled(Box)(() => ({
  width: '60px',
  height: '60px',
  borderRadius: '8px',
  background: 'rgba(145, 255, 77, 0.2)',
  display: 'flex',
  justifyContent: 'center',
  flexShrink: '0',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    width: '48px',
    height: '48px',
  },
}));

export interface AffiliateStatsBlockProps {
  total: number;
  commission: number;
  last30days: number;
  commissionLast30days: number;
  countUserReffer: number;
}