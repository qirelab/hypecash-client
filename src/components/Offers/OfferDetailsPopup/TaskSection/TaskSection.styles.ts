import { Box, styled, Typography } from '@mui/material';

export interface Task {
  price: number;
  description: string;
  status: string;
  offerStatus: string;
}

export const StyledTaskName = styled(Typography)<{ isStrikethrough?: boolean }>(({ isStrikethrough }) => ({
  fontWeight: 500,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '70%',
  textDecoration: isStrikethrough ? 'line-through' : 'none',
}));

export const StyledContainer = styled(Box)<{ isOpacityBlock?: boolean }>(({ isOpacityBlock }) => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#4E548A',
  padding: '10px',
  opacity: isOpacityBlock ? '0.5' : '1',
  borderRadius: '8px',
  width: '100%',
  alignItems: 'center',
}));