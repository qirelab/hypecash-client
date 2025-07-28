import { Box, BoxProps, styled } from '@mui/material';

export const StyledContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  gap: '10px',
  width: '100%',
  margin: '40px',
  maxWidth: '1105px',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    margin: '20px 0',
    alignItems: 'center',
    maxWidth: '536px',
  },
  '@media (width <= 375px)': {
    maxWidth: '100%',
  },
}));