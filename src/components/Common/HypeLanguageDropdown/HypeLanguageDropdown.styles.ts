import { MenuProps, Select, styled } from '@mui/material';

export interface HypeSelectProps {
  size: 'small' | 'medium';
}

export const StyledSelect = styled(Select)<HypeSelectProps>(({
  size
}) => ({
  '&': {
    width: size === 'small' ? '75px' : '95px',
    height: size == 'small' ? '60px' : '40px',
    padding: '18px 10px',
    'svg': {
      flexShrink: 0,
      cursor: 'pointer',
    },
  },
  '.MuiInputBase-root': {
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  '& .MuiSelect-select': {
    maxWidth: '100%',
    padding: '0 20px 0 0 !important',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'white',
    fontWeight: 700,
    'p':{
      display: size === 'small' ? 'none' : 'block', 
    },
    'svg': {
      width: '24px',
      height: '24px',
    },
  },
}));

export const HypeMenuProps: Partial<MenuProps> = {
  PaperProps: {
    sx: {
      padding: '8px',
      marginTop: '10px',
      backgroundColor: '#3E4479',
      '--Paper-overlay': 'none !important',
      '--Paper-shadow': 'none !important',
      borderRadius: '8px',
      border: '1px solid #A7B1F4',
      boxShadow: 'none',
      'ul': {
        padding: 0,
      },
      'li': {
        backgroundColor: 'none !important',
        gap: '10px',
        padding: '10px',
        borderRadius: '8px',
        fontWeight: 500,
        height: '42px',
        color: '#A7B1F4',
        ':hover': {
          backgroundColor: '#4E548A'
        },
        'svg': {
          width: '24px',
          height: '24px',
        },
        '&[aria-selected="true"]': {
          backgroundColor: '#4E548A',
          color: 'white',
        },
      },
    },
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'left',
    },
    transformOrigin: {
      vertical: 'top',
      horizontal: 'left',
    },
  },
};
