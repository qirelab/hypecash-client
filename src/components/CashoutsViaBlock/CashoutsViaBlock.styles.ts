import { Box, styled } from '@mui/material';

export interface CashoutsViaBlockProps {
  icons: string[];
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '35px',
}));

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '30px',
  flexDirection: 'column',
  padding: '20px 5px',
  backgroundColor: '#4D54924D',
  overflow: 'hidden',
}));