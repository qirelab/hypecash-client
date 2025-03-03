import { Box, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  gap: '20px',
  maxWidth: '1105px',
  width: '100%',
}));

export const StyledSection = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '50%',
}));

export const StyledButton = styled(HypeButton)(() => ({
  width: '48px',
  height: '48px',
  flexShrink: 0,
}));

export const StyledButtonWithBg = styled(StyledButton)(() => ({
  backgroundColor: '#A7B1F433',
  'path': {
    fill: '#A7B1F4',
  },
  '&:hover': {
    'path': {
      fill: 'white',
    },
    backgroundColor: '#A7B1F41A',
  },
}));

export const StyledButtonWithRadius = styled(StyledButton)(() => ({
  borderRadius: '40px',
  'path': {
    fill: '#A7B1F4',
  },
  '&:hover': {
    'path': {
      fill: 'white',
    },
  },
}));
