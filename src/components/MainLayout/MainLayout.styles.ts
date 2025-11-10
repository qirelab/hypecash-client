import { Box, styled } from '@mui/material';

export const StyledContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['chatOpen', 'tmpDrawer'].includes(prop),
})<{ chatOpen: boolean, tmpDrawer: boolean }>(({ theme, chatOpen, tmpDrawer }) => ({
  position: 'relative',
  marginLeft: '256px',
  marginRight: chatOpen && !tmpDrawer ? '398px' : '0',
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  '@media (width <= 1024px)': {
    marginLeft: '0px',
  },
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
}));
