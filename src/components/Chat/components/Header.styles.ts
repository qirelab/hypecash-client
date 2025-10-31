import { Menu, MenuItem, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledHeaderMenu = styled(HypeButton)(() => ({
  display: 'flex',
  alignItems: 'center',
  padding: '16px 10px',
  backgroundColor: '#4E548A',

  '& img': {
    border: '1px solid #91FF4D',
    borderRadius: '50%',
  },

  '& svg': {
    marginTop: '4px',
    transform: 'rotate(90deg)',
  },

  '@media (width <= 1024px)': {
    padding: '6px 10px',
  },
}));

export const StyledHelpCenterButton = styled(HypeButton)(() => ({
  display: 'flex',
  alignItems: 'center',
  padding: '18px',
  backgroundColor: '#4E548A',

  '@media (width <= 1024px)': {
    padding: '8px 18px',
  },
}));

export const StyledMenu = styled(Menu)(() => ({
  '& .MuiMenu-paper': {
    marginTop: '20px',
    padding: '12px 20px',
    backgroundColor: '#4E548A',
    border: '1px solid #A7B1F4',
  },
}));

export const StyledMenuItem = styled(MenuItem)(() => ({
  '&.MuiMenuItem-root': {
    display: 'flex',
    gap: '10px',
    padding: '10px',
    borderRadius: '4px',

    '& svg': {
      marginLeft: 'auto',
    },
  },
}));
