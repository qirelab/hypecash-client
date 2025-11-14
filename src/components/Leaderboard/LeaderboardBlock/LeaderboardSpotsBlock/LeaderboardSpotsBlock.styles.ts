import {
  Box,
  BoxProps,
  styled,
  Typography,
  TypographyProps,
} from '@mui/material';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { HypeAvatarProps } from '@/components/Common/HypeAvatar/HypeAvatar.styles';

export const StyledSpotsContainer = styled(Box)<
  BoxProps & { spot?: 'first' | 'second' | 'third' }
>(({ spot = 'first' }) => ({
  position: 'relative',
  backgroundImage: `url(/images/spots/leaderboard-1-st.svg)`,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '100% 100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '40px 0 7px 0',
  justifyContent: 'space-between',
  ...(spot === 'first' && {
    height: '180px',
    width: '180px',
    backgroundImage: `
      url(/images/spots/leaderboard-1-st-gradient.svg),
      url(/images/spots/leaderboard-1-st.svg)
    `,
    '@media (width <= 1024px)': {
      width: '114px',
      backgroundImage: `
        url(/images/spots/leaderboard-1-st-gradient-mobile.svg),
        url(/images/spots/leaderboard-1-st-mobile.svg)
      `,
    },
  }),
  ...(spot === 'second' && {
    height: '160px',
    width: '180px',
    backgroundImage: `
      url(/images/spots/leaderboard-2-st-gradient.svg),
      url(/images/spots/leaderboard-2-st.svg)
    `,
    '@media (width <= 1024px)': {
      width: '114px',
      backgroundImage: `
        url(/images/spots/leaderboard-2-st-gradient-mobile.svg),
        url(/images/spots/leaderboard-2-st-mobile.svg)
      `,
    },
  }),
  ...(spot === 'third' && {
    height: '160px',
    width: '180px',
    backgroundImage: `
      url(/images/spots/leaderboard-3-st-gradient.svg),
      url(/images/spots/leaderboard-3-st.svg)
    `,
    '@media (width <= 1024px)': {
      width: '114px',
      backgroundImage: `
        url(/images/spots/leaderboard-3-st-gradient-mobile.svg),
        url(/images/spots/leaderboard-3-st-mobile.svg)
      `,
    },
  }),
}));

export const StyledHypeAvatar = styled(HypeAvatar)<HypeAvatarProps>(() => ({
  position: 'absolute',
  height: '60px',
  width: '60px',
  top: '0px',
  transform: 'translateY(-51%)',
}));

export const StyledName = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 700,
  fontSize: '16px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  textAlign: 'center',
}));

export const StyledPrizeAmount = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 700,
  fontSize: '16px',
  color: '#FFF',
  textAlign: 'center',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '& > span': {
    fontSize: '12px',
  },
}));

export const StyledPrize = styled(Typography)<TypographyProps>(() => ({
  fontWeight: 500,
  fontSize: '14px',
  color: '#A7B1F4',
  textAlign: 'center',
}));

export const StyledMedal = styled('img')<{ size?: 'large' | 'medium' }>(
  ({ size = 'medium' }) => ({
    ...(size === 'large' && {
      width: '40px',
      height: '40px',
    }),
    ...(size === 'medium' && {
      width: '36px',
      height: '36px',
    }),
  })
);

export interface LeaderboardSpot {
  spot: 'first' | 'second' | 'third';
  avatarColor: string;
  medalUrl: string;
  medalSize: 'large' | 'medium';
  dailyPrize: number;
  monthlyPrize: number;
}

interface User {
  uid: string;
  name: string;
  avatarUrl: string;
}

export interface Leaderboard {
  data: {
    user: User;
    totalEarnings: number;
    prize: number;
  }[],
  userStats: {
    totalEarnings: number;
    position: number;
  };
};

export interface LeaderboardSpotsBlockProps extends BoxProps {
  type: 'Daily' | 'Monthly';
  topUsers: Leaderboard['data'];
}
