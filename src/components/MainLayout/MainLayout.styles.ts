import { Box, styled } from '@mui/material';

export const StyledContainer = styled(Box)(() => ({
  position: 'relative',
  marginLeft: '256px',
  flexGrow: 1,
  '@media (width <= 1024px)': {
    marginLeft: '0px',
  },
}));