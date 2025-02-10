import { Box, styled } from '@mui/material';

export interface InfoSectionProps {
  title: string;
  description: string;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#4E548A',
  padding: '10px',
  borderRadius: '8px',
  width: '100%',
  flexDirection: 'column',
}));