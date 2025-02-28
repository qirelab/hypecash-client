import { Box } from '@mui/material';
import { styled } from '@mui/system';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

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

export const StyledButton = styled(HypeButton)(() => ({
  width: '50%',
  height: '68px',
  color: 'white',
  fontWeight: 700,
}));
