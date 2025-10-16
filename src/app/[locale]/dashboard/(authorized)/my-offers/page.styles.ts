import styled from '@emotion/styled';
import { Box, Typography } from '@mui/material';

export const StyledMyOffersContainer = styled(Box)({
  backgroundColor: '#4D54924D',
  borderRadius: '20px 20px 0 0',
  padding: '40px 0 40px 40px',
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: '40px',
  '@media (max-width: 1024px)': {
    borderRadius: 'unset',
    padding: '20px 0px 20px 16px',
    gap: '20px',
  },
});

export const StyledMobileHeading = styled(Typography)({
  display: 'none',
  textTransform: 'capitalize',
  whiteSpace: 'nowrap',
  fontWeight: 700,
  '@media (max-width: 1024px)': {
    display: 'block',
  },
});

export const StyledDesktopHeading = styled(Typography)({
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  fontWeight: 900,
  '@media (max-width: 1024px)': {
    display: 'none',
  },
});