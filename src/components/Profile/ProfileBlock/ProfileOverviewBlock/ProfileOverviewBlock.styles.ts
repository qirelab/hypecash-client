import { Box, Typography } from '@mui/material';
import { styled } from '@mui/system';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';

export interface ProfileOverviewBlockProps {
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
  '@media (width <= 1024px)': {
    padding: '20px 16px',
    alignItems: 'flex-start',
  },
}));

export const StyledNameContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '40px',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  overflow: 'hidden',
  flex: 1,
  maxWidth: '100%',
  '@media (width <= 1024px)': {
    gap: '20px',
  },
}));

export const StyledNameTypography = styled(Typography)({
  fontWeight: 600,
  lineHeight: '27px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  width: '100%',
});

export const StyledJoinedTypography = styled(Typography)({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  width: '100%',
});

export const StyledHypeLinearProgress = styled(HypeLinearProgress)(() => ({
  width: '100%',
}));

export const StyledHypeAvatar = styled(HypeAvatar)(() => ({
  aspectRatio: '1/1',
  width: '25%',
  height: 'auto',
  '@media (width <= 1024px)': {
    display: 'none',
  },
}));

export const StyledHypeAvatarTablet = styled(HypeAvatar)(() => ({
  display: 'none',
  '@media (width <= 1024px)': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
}));