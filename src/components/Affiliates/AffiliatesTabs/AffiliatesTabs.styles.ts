import { Box, BoxProps, styled } from '@mui/material';

export const StyledTabsContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  '@media (width <= 1024px)': {
    '& .MuiTabPanel-root': {
      padding: '20px 0 0 0',
    },
  },
}));