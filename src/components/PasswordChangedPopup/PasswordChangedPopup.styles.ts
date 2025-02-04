import styled from '@emotion/styled';
import { Typography, TypographyProps } from '@mui/material';

export const StyledTypographyPopup = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: 16,
}));

export const StyledResendTypographyPopup = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 700,
  fontSize: 16,
  color: '#91FF4D',
  cursor: 'pointer',
  '&:hover': {
    opacity: '0.8',
  },
}));

export interface EmailInstructionsPopupProps {
  email: string;
}
