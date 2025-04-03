'use client';
import { Box } from '@mui/material';
import { BoxProps, styled } from '@mui/system';

interface BackgroundBoxProps extends BoxProps {
  logosrc: string;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px 40px',
  backgroundColor: '#4D54924D',
}));

export const StyledBackgroundBox = styled(Box)<BackgroundBoxProps>(({ logosrc }) => ({
  width: '225px',
  height: '90px',
  backgroundImage: `url(${logosrc})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
}));
