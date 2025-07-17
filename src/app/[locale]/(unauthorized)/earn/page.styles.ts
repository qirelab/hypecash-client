'use client';
import { Box, BoxProps, styled } from '@mui/material';

export const StyledLiveAccountsSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  marginTop: '10px',
  padding: '0 0 0 40px',
  '@media (width <= 1024px)': {
    padding: '0 0 0 15px',
  },
}));