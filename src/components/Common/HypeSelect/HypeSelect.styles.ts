import { MenuProps, Select, styled } from '@mui/material';

export interface HypeSelectProps {
  width?: string;
  height?: string;
  maxWidth?: string;
}

export const StyledSelect = styled(Select)<HypeSelectProps>(({
  width, height, maxWidth,
}) => ({
  '&': {
    width: `${width}`,
    height: `${height}`,
    maxWidth: `${maxWidth}`,
    padding: '10px 20px',
    cursor: 'pointer',
    'svg': {
      flexShrink: 0,
    },
  },
  '.MuiInputBase-root': {
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  '& .MuiSelect-select': {
    maxWidth: '100%',
    padding: '0 10px 0 0 !important',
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
      },
    },
  },
}));

export const HypeMenuProps: Partial<MenuProps> = {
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
      'ul': {
        padding: 0,
      },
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
          },
        },
        'svg': {
          width: '20px',
          height: '20px',
          'path': {
            fill: '#A7B1F4',
          },
        },
        '&[aria-selected="true"]': {
          color: 'white',
          backgroundColor: '#3E4479',
          '& .MuiCheckbox-root': {
            '& svg': {
              '& path': {
                fill: '#070C16',
              },
            },
          },
          'svg': {
            'path': {
              fill: '#91FF4D',
            },
          },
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
