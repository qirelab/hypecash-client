import { Box, BoxProps, styled, Typography } from '@mui/material';
import { LeaderboardUser } from '../LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';

export const StyledNumberContainer = styled(Box)<BoxProps>(() => ({
  width: '32px',
  height: '32px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  color: '#91FF4D',
  backgroundColor: 'rgba(145, 255, 77, 0.2)',
  borderRadius: '8px',
  fontWeight: '700',
  fontSize: '16px',
}));

export const StyledSeparator = styled(Box)<BoxProps>(() => ({
  height: '1px',
  width: '100%',
  background: '#323867',
}));

export const StyledListContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  '& > div:last-of-type > div:last-child': {
    display: 'none',
  },
}));

export const StyledName = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: '16px',
  cursor: 'pointer',
}));

export interface LeaderboardListBlockProps extends BoxProps {
  users: LeaderboardUser[];
}