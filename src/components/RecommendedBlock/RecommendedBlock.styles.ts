'use client';
import { Box } from '@mui/material';
import { BoxProps, styled } from '@mui/system';

interface BackgroundBoxProps extends BoxProps {
  logosrc: string;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px 40px',
  backgroundColor: '#4D54924D',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
  },
}));

export const StyledBackgroundBox = styled(Box)<BackgroundBoxProps>(({ logosrc }) => ({
  width: '100%',
  maxWidth: '225px',
  height: '100%',
  aspectRatio: '225/90',
  backgroundImage: `url(${logosrc})`,
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
}));