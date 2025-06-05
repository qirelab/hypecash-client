import { Box, styled } from '@mui/material';

export interface CashoutsViaBlockProps {
  icons: string[];
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-evenly',
  '@media (width <= 1024px)': {
    justifyContent: 'center',
    gap: 'clamp(10px, 5vw, 40px)',
    '& > svg:nth-child(n+8)': {
      display: 'none',
    },
    '& svg': {
      width: '40px',
      height: '40px',
    },
  },
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '30px',
  flexDirection: 'column',
  padding: '20px 0',
  backgroundColor: '#4D54924D',
  overflow: 'hidden',
}));