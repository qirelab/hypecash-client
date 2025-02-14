import { Box, styled } from '@mui/material';

export interface CashoutsViaBlockProps {
  icons: string[];
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-evenly',
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '30px',
  flexDirection: 'column',
  padding: '20px 0',
  backgroundColor: '#4D54924D',
  overflow: 'hidden',
}));