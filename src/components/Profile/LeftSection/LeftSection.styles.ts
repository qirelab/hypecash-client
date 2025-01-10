import { Box } from '@mui/material';
import { styled } from '@mui/system';

export interface LeftSectionProps {
  firstName: string; 
  lastName: string; 
  avatarUrl: string; 
  joinedDate: Date;
  level: number; 
  coinsToLevelUp: number; 
  progress: number; 
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
  backgroundColor: '#3E4479',
  padding: '20px',
  borderRadius: '16px',
  alignItems: 'center',
}));
