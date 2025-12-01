import { Box, BoxProps, styled } from '@mui/material';

export const StyleddAffiliatesProfile = styled(Box)<BoxProps>(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  marginTop: '20px',
  gap: '20px',
  width: '100%',
  '@media (width <= 700px)': {
    gridTemplateColumns: '1fr',
  },
}));

export const StyledLoadingBlock = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  height: '232px',
  justifyContent: 'center',
  alignItems: 'center',
  '@media (width <= 700px)': {
    height: '475px',
  },
}));

export interface UserAffiliatesStats {
  earnings: {
    total: number;
    commission: number;
    last30days: number;
    commissionLast30days: number;
  };
  countUserReffer: number;
}

export interface ClaimReferral {
  claimedAmount: number;
}