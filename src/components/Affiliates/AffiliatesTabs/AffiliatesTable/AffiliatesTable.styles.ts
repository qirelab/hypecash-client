import { Box, BoxProps, styled } from '@mui/material';
import { JSX } from 'react';

export interface Row {
  referrals: JSX.Element;
  completed: number;
  earned: string;
  commission: string;
}

export interface UserAffiliate {
  referrerUserUid: string;
  referredUserUid: string;
  user: {
    email: string;
    name: string;
    avatarUrl: string;
    totalEarned: number;
    countCompletedOffers: number;
    joinedAt: Date;
    totalCommission: number;
  };
}

export const StyledTabContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '@media (width <= 1024px)': {
    gap: '20px',
    '& .MuiTable-root .MuiTableCell-root': {
      fontSize: '14px',
      '& .MuiTypography-root': {
        fontSize: '14px',
      },
    },
  },
}));