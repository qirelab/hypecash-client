import { Box, BoxProps, styled, Typography } from '@mui/material';
import { Leaderboard } from '../LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';

interface StyledNumberContainerProps extends BoxProps {
  color?: string;
  backgroundColor?: string;
}

export const StyledNumberContainer = styled(Box)<StyledNumberContainerProps>(
  ({ color = '#91FF4D', backgroundColor = 'rgba(145, 255, 77, 0.2)' }) => ({
    width: '32px',
    height: '32px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color,
    backgroundColor,
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '16px',
  })
);

export const StyledListContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  padding: '40px',
  borderRadius: '20px 20px 0 0',
  backgroundColor: 'rgba(77, 84, 146, 0.3)',
  flexDirection: 'column',
  '& > div:last-of-type > div:last-child': {
    display: 'none',
  },
  '@media (width <= 1024px)': {
    padding: '16px',
    borderRadius: 0,
  },
}));

export const StyledName = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '16px',
}));

export interface LeaderboardListBlockProps extends BoxProps {
  users: Leaderboard['data'];
  isDaily: boolean;
  meta: {
    total: number;
    limit: number;
    offset: number;
  } | null;
  userStats: {
    totalEarnings: number;
    position: number;
  };
};
