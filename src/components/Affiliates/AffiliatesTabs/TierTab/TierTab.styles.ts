import { Box, BoxProps, styled } from '@mui/material';

export const StyledListContainer = styled(Box)<BoxProps>(() => ({
  display: 'grid',
  gap: '10px',
  gridTemplateColumns: '1fr',
  '@media (min-width:570px)': {
    gridTemplateColumns: '1fr 1fr',
  },
  '@media (min-width:1170px)': {
    gridTemplateColumns: '1fr 1fr 1fr',
  },
}));

export const StyledTabContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
  '@media (width <= 1024px)': {
    gap: '20px',
  },
}));