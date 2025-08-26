import { Box, Typography } from '@mui/material';
import { styled } from '@mui/system';

export interface StatisticBlockProps {
  title: string; 
  subtitle: string; 
  icon: string;
}

export const StyledIconContainer = styled(Box)(() => ({
  backgroundColor: '#91FF4D33',
  display: 'flex', 
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
  width: '60px',
  height: '60px',
  flexShrink: 0,
  svg: {
    flexShrink: 0,
  },
  '@media (width < 1024px)': {
    width: '48px',
    height: '48px',
  },
}));

export const StyledSubtitle = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 500,
  '@media (width < 1024px)': {
    fontSize: '14px',
  },
}));
