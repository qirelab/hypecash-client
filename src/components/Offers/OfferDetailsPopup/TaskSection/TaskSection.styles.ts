import { Box, styled } from '@mui/material';

export interface Task {
  price: number;
  description: string;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#4E548A',
  padding: '10px',
  borderRadius: '8px',
  width: '100%',
  alignItems: 'center',
}));