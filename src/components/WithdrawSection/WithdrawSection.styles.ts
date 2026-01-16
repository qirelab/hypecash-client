'use client';

import { styled, Typography } from '@mui/material';
import WithdrawBlock from './WithdrawBlock/WithdrawBlock';

export const StyledWithdrawBlock = styled(WithdrawBlock)(() => ({
  gap: '30px 20px',
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 160px))',
  '@media (width <= 1024px)': {
    gap: '10px',
  },
  '@media (width <= 375px)': {
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 160px))',
  },
}));

export const StyledTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '29px',
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));
