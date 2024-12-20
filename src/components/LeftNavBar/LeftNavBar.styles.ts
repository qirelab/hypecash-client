import styled from '@emotion/styled';
import { Drawer } from '@mui/material';
import HypeListButton from '../Common/HypeList/HypeList';

export const StyledDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    background: 'none',
    color: '#fff',
    width: '256px',
    border: 'none',
    top: 'auto',
  },
}));

export const StyledHypeListButton = styled(HypeListButton)(() => ({
  flexGrow: 0,
  height: '60px',
}));