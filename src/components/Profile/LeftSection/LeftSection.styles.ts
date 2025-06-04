import { Box, Typography } from '@mui/material';
import { styled } from '@mui/system';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';

export interface LeftSectionProps {
  name: string; 
  avatarUrl?: string; 
  createAt: Date;
  level: number; 
  coinsToLevelUp: number; 
  progress: number; 
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  backgroundColor: '#3E4479',
  padding: '20px',
  borderRadius: '16px',
  alignItems: 'center',
  overflow: 'hidden',
}));

export const StyledNameTypography = styled(Typography)(() => ({
  fontWeigh: 600,
  lineHeight: '27px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}));

export const StyledHypeLinearProgress = styled(HypeLinearProgress)(() => ({
  width: '100%',
}));