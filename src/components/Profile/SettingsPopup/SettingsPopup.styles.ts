import { Box } from '@mui/material';
import { styled } from '@mui/system';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  flexDirection: 'column',
  width: '904px',
  marginTop: '70px',
  padding: '20px',
}));

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
}));

export const StyledInfoContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  padding: '20px',
  backgroundColor: '#313668',
  borderRadius: '16px',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '2px',
  borderRadius: '16px',
  background: 'linear-gradient(180deg, #373c6f, #313668)',
}));