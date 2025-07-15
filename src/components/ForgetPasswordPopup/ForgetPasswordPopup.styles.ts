import { Box, styled, Typography } from '@mui/material';
import HypeButton from '../Common/HypeButton/HypeButton';

export const StyledIconContainer = styled(Box)(() => ({
  width: '48px',
  height: '48px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid #91FF4D',
  backgroundColor: '#91FF4D33',
  borderRadius: '8px',
}));

export const StyledButtonContainer = styled(Box)(() => ({
  display: 'none',
  '@media (width <= 1024px)': {
    display: 'flex',
    gap: '10px',
  },
}));

export const StyledButton = styled(HypeButton)(() => ({
  '@media (width <= 1024px)': {
    display: 'none',
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));

