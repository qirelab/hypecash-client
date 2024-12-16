import styled from '@emotion/styled';
import { Drawer } from '@mui/material';
import HypeListButton from '../Common/HypeList/HypeList';

export const StyledDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    paddingTop: '70px',
    background: 'none',
    color: '#fff',
    width: '260px',
    border: 'none',
  },
}));

export const StyledHypeListButton = styled(HypeListButton)(() => ({
  flexGrow: 0,
  height: '60px',
}));