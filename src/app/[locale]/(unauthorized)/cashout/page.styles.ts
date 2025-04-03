'use client';
import { styled } from '@mui/material';
import StartEarningBlock from '@/components/StartEarningBlock/StartEarningBlock';

export const StyledStartEarningBlock = styled(StartEarningBlock)(() => ({
  '& > div': {
    background: '#3E4479',
    '& a: hover': {
      filter: 'brightness(0.8)',
    },
  },
}));