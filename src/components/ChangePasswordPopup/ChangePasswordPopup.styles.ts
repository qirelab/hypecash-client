import { Box, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';

export const StyledBoxInputPopup = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
}));

export const StyledButtonPopup = styled(HypeButton)<HypeButtonProps>(() => ({
  width: '220px',
  height: '48px',
  textTransform: 'uppercase',
  fontSize: '14px',
}));