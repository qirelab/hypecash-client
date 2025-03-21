'use client';
import { Box, styled } from '@mui/material';

export const StyledBackgroundContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  background: 'rgba(77, 84, 146, 0.3)',
  borderRadius: '20px 20px 0 0',
  width: '100%',
  justifyContent: 'center',
  gap: '20px',
  padding: '40px 0 30px 40px',
}));