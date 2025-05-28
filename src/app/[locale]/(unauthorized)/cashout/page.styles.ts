'use client';
import { lighten, styled } from '@mui/material';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';

export const StyledStartEarningBlock = styled(StartEarningBlock)(() => ({
  '& > div': {
    background: '#3E4479',
    '& a: hover': {
      color: lighten('#91FF4D', 0.4),
      textDecoration: 'underline',
    },
  },
}));