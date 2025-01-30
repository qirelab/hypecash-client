import { Box } from '@mui/material';
import { styled } from '@mui/system';

export interface ActionsAccountProps {
  type: 'delete' | 'logout';
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  flexDirection: 'column',
  width: '680px',
  padding: '20px',
}));
