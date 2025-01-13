import { Box } from '@mui/material';
import { styled } from '@mui/system';

export interface StatisticBlockProps {
  title: string; 
  subtitle: string; 
  icon: string;
}

export const StyledIconContainer = styled(Box)(() => ({
  padding: '18px',
  backgroundColor: '#91FF4D33',
  display: 'flex', 
  alignItems: 'center',
  borderRadius: '8px',
  width: 'auto',
}));
