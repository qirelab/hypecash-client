import { Box, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';

export const StyledBoxInputPopup = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
}));

export const StyledButtonPopup = styled(HypeButton)<HypeButtonProps>(() => ({
  width: '100%',
  height: '48px',
  textTransform: 'uppercase',
  fontSize: '14px',
}));

export const StyledTypographyPopupTitle = styled(Typography)(() => ({
  fontWeight: 900,
  fontSize: 24,
  textAlign: 'center',
  textTransform: 'uppercase',
  '@media (width <= 1024px)': {
    fontSize: 20,
  },
}));