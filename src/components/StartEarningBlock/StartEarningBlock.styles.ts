'use client';
import { Box, styled } from '@mui/material';

export const StyledStatisticBox = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  gap: '20px',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    flexWrap: 'wrap',
    '& > div': {
      width: '100%',
    },
  },
}));