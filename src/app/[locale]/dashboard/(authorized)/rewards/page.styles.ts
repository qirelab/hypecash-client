import { Box, BoxProps, styled } from '@mui/material';

export const StyledRewardsContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  width: '100%',
}));

export const StyledWrapper = styled(Box)(() => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
}));

export const StyledTabsContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'center',
  flex: 1,
}));