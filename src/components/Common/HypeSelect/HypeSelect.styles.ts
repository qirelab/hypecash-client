import { Box, InputLabel, MenuItem, MenuProps, ModalProps, Select, SelectProps, styled } from '@mui/material';
import HypeButton from '../HypeButton/HypeButton';

export interface HypeSelectProps {
  width?: string;
  height?: string;
}

export const HypeSelect = styled(Select)<HypeSelectProps>(({
width, height
}) => ({
  '.MuiInputBase-root': {
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    'svg':{
      width: '20px', 
      height: '20px',
      flexShrink: 0,
    }
  },
  '.MuiSelect-select': {
    maxWidth: '100%',
    padding: '9px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: 'white',
    fontWeight: 700,
    'svg': {
      width: '20px',
      height: '20px',
      'path': {
        fill: 'white',
      }
    }
  }

}));

export const CustomMenuProps: Partial<MenuProps> = {
  PaperProps: {
    sx: {
      padding: '20px',
      marginTop: '10px',
      backgroundColor: '#3E4479',
      '--Paper-overlay': 'none !important',
      '--Paper-shadow': 'none !important',
      borderRadius: '8px',
      border: '1px solid #A7B1F4',
      boxShadow: 'none',
      'li': {
        gap: '10px',
        padding: '10px',
        borderRadius: '4px',
        fontWeight: 700,
        height: '42px',
        color: '#A7B1F4',
        ':hover': {
          color: 'white',
          'path': {
            fill: 'white',
          }
        },
        'svg': {
          width: '20px',
          height: '20px',
          'path': {
            fill: '#A7B1F4'
          }
        },
        '&[aria-selected="true"]': {
          color: 'white',
          backgroundColor: '#3E4479',
          'svg': {
            'path': {
              fill: '#91FF4D',
            },
          },
        },
      }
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

export const HypeMenu = styled(MenuItem)(() => ({
}));

export const StyledModalContainer = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100px',
  minWidth: '100px',
}));

export const StyledModalCloseButton = styled(HypeButton)(() => ({
  position: 'absolute',
  right: 0,
  top: 0,
}));