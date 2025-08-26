import { Box } from '@mui/material';
import { styled } from '@mui/system';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '30px',
  flexDirection: 'column',
  maxWidth: '100%',
  width: '536px',
  padding: '52px 16px 20px 16px',
}));
