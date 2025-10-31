import { Box, Drawer, styled } from '@mui/material';
import { Link } from '@/i18n/routing';
import HypeListButton from '../Common/HypeList/HypeList';

export const StyledDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    zIndex: '1202',
    background: '#252A55',
    color: '#fff',
    width: '256px',
    border: 'none',
    top: '0',
    padding: '20px 0',
  },
}));

export const StyledBackground = styled(Box, {
  shouldForwardProp: (prop: string) => !['isOpenMenu'].includes(prop),
})<{ isOpenMenu: boolean }>(({ isOpenMenu }) => ({
  display: 'none',
  '@media (width <= 1024px)': {
    display: 'block',
    visibility: 'hidden',
    opacity: '0',
    pointerEvents: 'none',
    transition: 'opacity 0.3s ease, visibility 0s linear 0.3s',
    zIndex: '1201',
    position: 'fixed',
    top: '0px',
    left: '0px',
    width: '100%',
    height: '100vh',
    background: 'rgba(0, 0, 0, 0.6)',
    ...(isOpenMenu && {
      visibility: 'visible',
      opacity: '1',
      pointerEvents: 'auto',
      transition: 'opacity 0.3s ease, visibility 0s linear 0s',
    }),
  },
}));

export const StyledLink = styled(Link)(() => ({
  padding: '0 15px',
  marginBottom: '40px',
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  '& img': {
    width: '24px',
    height: '24px',
  },
  '& span': {
    color: '#91FF4D',
  },
}));

export const StyledHypeListButton = styled(HypeListButton)(() => ({
  flexGrow: 0,
  height: '60px',
  padding: '0 15px',
}));

export const StyledLanguageDropdownContainer = styled(Box)(() => ({
  margin: 'auto 0 0 15px',
  width: '97px',
}));
