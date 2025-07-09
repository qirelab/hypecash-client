import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledName = styled(Typography)(() => ({
  fontSize: '24px',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '100%',
}));

export const StyledStats = styled(Typography)(() => ({
  fontSize: '16px',
  fontWeight: 700,
}));

export const StyledEmail = styled(Typography)(() => ({
  fontSize: '14px',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));

export const StyledStatsRecord = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '10px',
}));

export interface LeaderboardUserProfile {
  avatarUrl: string;
  name: string;
  statistic: {
    totalEarned: number;
    countCompletedOffers: number;
  } | null;
}

export interface ReferrerUserPublic {
  email: string;
  avatarUrl: string;
}

export interface LeaderboardEntryResponse {
  isPrivate: boolean;
  leaderboardUser: LeaderboardUserProfile;
  referrerUser: ReferrerUserPublic | null;
}

export interface LeaderboardStatsPopupProps extends BoxProps {
  uid: string;
};