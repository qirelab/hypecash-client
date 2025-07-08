import { Box, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  gap: '20px',
  width: '100%',
  '@media (width <= 1024px)': {
    flexDirection: 'column',
    padding: '20px 16px',
  },
}));

export const StyledEditContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    width: '100%',
    flexDirection: 'column',
  },
}));

export const StyledEditButtonContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  '@media (width <= 1024px)': {
    width: '100%',
    '& > *:first-child': {
      width: '48px',
    },
    '& > *:nth-child(2)': {
      flex: 1,
    },
  },
}));

export const StyledButtonContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  '@media (width <= 1024px)': {
    width: '100%',
    flexWrap: 'wrap',
  },
}));

export const StyledSection = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  width: '50%',
  '@media (width <= 1024px)': {
    width: '100%',
    gap: '10px',
    alignItems: 'self-start',
  },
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

export const StyledShareButton = styled(StyledButton)(() => ({
  backgroundColor: '#A7B1F433',
  width: '100%',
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
