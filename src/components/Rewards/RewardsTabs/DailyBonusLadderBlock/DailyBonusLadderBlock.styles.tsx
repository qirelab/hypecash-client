import { Box, BoxProps, styled } from '@mui/material';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  height: '100%',
  width: '100%',
  gap: 10,
  padding: '20px',
  '@media (width <= 1094px)': {
    padding: 0,
  },
  '@media (width < 690px)': {
    flexDirection: 'column',
  },
}));


export const StyledBlock = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
}));
