import { JSX } from 'react';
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
}

export const StyledStatsContainer = styled(Box)<BoxProps>(() => ({
  width: '50%',
  flex: '0 0 calc(50% - 10px)',
  display: 'flex',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  flexDirection: 'column',
  justifyContent: 'space-between',
}));

export const StyledTypographySubtitle = styled(Typography)(() => ({
  fontWeight: '500',
  fontSize: '16px',
  color: '#A7B1F4',
  textAlign: 'center',
  '@media (width <= 1200px)': {
    fontSize: '14px',
  },
}));

export const StyledSeparator = styled(Box)<BoxProps>(() => ({
  height: '1px',
  width: '100%',
  background: '#323867',
}));

export const StyledFlagContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['countryCode'].includes(prop),
})<{ countryCode: string }>(
  ({ countryCode }) => ({
    position: 'relative',
    width: '24px',
    height: '24px',
    minWidth: '24px',
    minHeight: '24px',
    backgroundImage: `url(/images/flags/${countryCode}.svg)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    borderRadius: '50%',
    boxShadow: '0px 2px 2px 0px #00000017',
  })
);

type Offer = {
  id: string;
  name: string;
  image: string;
  price: number;
};

type Task = {
  id: string;
  title: string;
  completed: boolean;
  rewardReceived: number;
  price: number;
  completionDate: string | null;
  status: string;
  description: string;
};

export type UserOfferItem = {
  offer: Offer;
  tasks: Task[];
};

type UserOffers = {
  data: UserOfferItem[];
  meta: {
    total: number;
  };
};

export type LeaderboardUserStats = {
  user: {
    name: string;
    avatarUrl?: string | undefined;
    private?: boolean;
    signUpCountryCode: string;
    createdAt: string | Date;
  };
  countReferredUsers: number;
  totalEarnings: number;
  totalEarningsThirtyDaysAgo: number;
  userOffers: UserOffers;
};

export interface Row {
  offer: JSX.Element;
  time: JSX.Element;
  reward: JSX.Element;
}
