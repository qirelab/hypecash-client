import { Box, List, styled } from '@mui/material';

export const StyledImageContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/sign-popup.png)',
  backgroundSize: 'cover',
  width: '50%',
  backgroundColor: '#0E112D',
  borderRadius: ' 0 16px 16px 0',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  paddingTop: '207px',
}));

export const StyledMoneyContainer = styled(Box)(() => ({
  width: '290px',
  height: '96px',
  padding: '10px 20px',
  backgroundColor: '#91FF4D',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const StyledAuthList = styled(List)<{ maxHeight?: string; opacity?: number }>(({ maxHeight, opacity = 1 }) => ({
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.7s ease-in-out',
  gap: '10px',
  flexWrap: 'nowrap',
  maxHeight: maxHeight || 'none',
  opacity,
  overflow: 'hidden',
  padding: '0px',
}));

