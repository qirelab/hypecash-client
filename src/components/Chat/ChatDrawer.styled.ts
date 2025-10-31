import { Drawer, styled } from '@mui/material';

const drawerWidth = 398;

export const StyledChatDrawer = styled(Drawer)(() => ({
  width: drawerWidth,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    backgroundColor: '#4D54924D',
    backdropFilter: 'blur(12px)',
  },
}));
