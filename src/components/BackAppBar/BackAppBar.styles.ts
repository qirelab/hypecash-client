import { Box, styled, Typography } from '@mui/material';

export const StyledTypography = styled(Typography)(() => ({
  '& > span': {
    color: '#91FF4D',
  },
}));

export const StyledContainer = styled(Box)(() => ({
  backgroundColor: '#242954',
  height: '70px',
  display: 'flex',
  alignItems: 'center',
  padding: '0 40px',
  gap: '15px',
  width: '100%',
  '@media (max-width: 1024px)': {
    padding: '20px 16px',
    height: '60px',
  },
}));

export const StyledDekstopContainer = styled(Box)(() => ({
  '@media (max-width: 1024px)': {
    display: 'none',
  },
}));

export const StyledMobileContainer = styled(Box)(() => ({
  '@media (min-width: 1024px)': {
    display: 'none',
  },
}));