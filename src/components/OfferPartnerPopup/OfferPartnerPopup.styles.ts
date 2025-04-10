'use client';
import { styled } from '@mui/material';
import { ArrowSquareOut } from '@/icons';

export const StyledIframe = styled('iframe')({
  width: '100%',
  height: '100%',
  border: 'none',
});

export const StyledArrowSquareOut = styled(ArrowSquareOut)({
  '&:hover': {
    'path': {
      fill: '#FFF',
    },
  },
});