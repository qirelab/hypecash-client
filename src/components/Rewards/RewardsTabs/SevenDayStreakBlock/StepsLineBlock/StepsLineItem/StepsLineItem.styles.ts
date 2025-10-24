import { Box, BoxProps, styled } from '@mui/material';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
}));

export interface StepsLineItemProps extends BoxProps {
  day: number,
  rewardCoins: number,
  randomReward: boolean,
  active: boolean,
};