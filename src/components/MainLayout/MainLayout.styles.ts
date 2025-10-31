import { Box, styled } from '@mui/material';

export const StyledContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['chatOpen'].includes(prop),
})<{ chatOpen: boolean }>(({ theme, chatOpen }) => ({
  position: 'relative',
  marginLeft: '256px',
  marginRight: chatOpen ? '398px' : '0',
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
