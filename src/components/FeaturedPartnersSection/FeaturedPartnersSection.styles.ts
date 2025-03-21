'use client';
import { Box, styled } from '@mui/material';

export interface FeaturedPartnersSectionProps {
  images: string[];
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  position: 'relative',
  alignItems: 'center',
  width: '100%',
  gap: '20px',
  flexDirection: 'column',
  backgroundColor: '#4D54924D',
  padding: '20px 40px',
  overflow: 'hidden',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    width: '40%',
    height: '100%',
    zIndex: 1,
  },
  '&::before': {
    left: 0,
    background:
      'linear-gradient(90deg, #262B58 0%, rgba(39, 44, 90, 0.8) 30%, rgba(39, 44, 90, 0.6) 70%, rgba(39, 44, 90, 0) 100%)',
  },
  '&::after': {
    right: 0,
    background:
      'linear-gradient(270deg, #262B58 0%, rgba(39, 44, 90, 0.8) 30%, rgba(39, 44, 90, 0.6) 70%, rgba(39, 44, 90, 0) 100%)',
  },
}));