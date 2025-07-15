import styled from '@emotion/styled';
import { Typography, TypographyProps } from '@mui/material';

export const StyledTypographyPopup = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: 16,
}));

export const StyledTypographyPopupTitle = styled(Typography)(() => ({
  fontWeight: 900,
  fontSize: 24,
  textAlign: 'center' as const,
  textTransform: 'uppercase' as const,
  '@media (width <= 1024px)': {
    fontSize: 20,
  },
}));

export const StyledResendTypographyPopup = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 700,
  fontSize: 16,
  color: '#91FF4D',
  cursor: 'pointer',
  '&:hover': {
    color: '#5BEF00',
  },
}));

export interface EmailInstructionsPopupProps {
  email: string;
}
