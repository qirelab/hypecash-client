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

export interface UserAffiliatesStats {
  earnings: {
    total: number;
    commission: number;
    last30days: number;
  };
  countUserReffer: number;
}

export interface ClaimReferral {
  claimedAmount: number;
}