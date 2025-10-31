import { Box, BoxProps, MenuProps, Select, styled, Typography } from '@mui/material';

export interface LanguageOption {
  code: string;
  label: string;
  icon: React.ReactNode;
}

export interface HypeSelectProps {
  size: 'small' | 'medium';
  isTabletMenu?: boolean;
}

export interface DropdownProps {
  langs: LanguageOption[];
}

export const StyledSelect = styled(Select, {
  shouldForwardProp: (prop: string) => !['isTabletMenu'].includes(prop),
})<HypeSelectProps>(({
  size, isTabletMenu,
}) => ({
  '&': {
    backgroundColor: size === 'small' ? '#2f3468' : '#1F2350CC',
    width: isTabletMenu
      ? '95px'
      : size === 'small'
        ? '75px'
        : '95px',
    height: size == 'small' ? '56px' : '40px',
    padding: size == 'small' ? '18px 10px' : '10px 8px',
    cursor: 'pointer',
    ...(isTabletMenu && {
      backgroundColor: '#3E4479 !important',
      '& > div.MuiSelect-select': {
        paddingRight: '0px !important',
        justifyContent: 'center',
      },
      '& .MuiSvgIcon-root': {
        display: 'none',
      },
    }),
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
    padding: '0 20px 0 0 !important',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'white',
    fontWeight: 700,
    '& p': {
      color: '#A7B1F4',
      display: (isTabletMenu || size !== 'small') ? 'block' : 'none',
    },
    'svg': {
      borderRadius: '50%',
      boxShadow: '0px 2px 2px 0px #00000017',
      width: '24px',
      height: '24px',
    },
  },
  '& .MuiSelect-icon': {
    top: '50%',
    transform: 'translateY(-50%)',
    transition: 'transform 150ms ease',
  },
  '& .MuiSelect-iconOpen': {
    transform: 'translateY(-50%) rotate(180deg)',
  },
  ...(size === 'small' && {
    '@media (max-width: 1024px)': {
      height: '44px',
      backgroundColor: '#33386f',
      padding: '10px',
    },
  }),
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
        '& p': {
          fontWeight: 500,
        },
        height: '42px',
        color: '#A7B1F4',
        ':hover': {
          backgroundColor: '#4E548A',
          color: 'white',
        },
        'svg': {
          borderRadius: '50%',
          boxShadow: '0px 2px 2px 0px #00000017',
          width: '24px',
          height: '24px',
        },
        '&[aria-selected="true"]': {
          backgroundColor: '#4E548A',
          color: 'white',
        },
      },
    },
  },
};

export const StyledBackgroundContainer = styled(Box)<BoxProps>(() => ({
  padding: '2px',
  borderRadius: '8px',
  background: 'linear-gradient(180deg, #3E447966, #2f3468)',
  '@media (max-width: 1024px)': {
    background: 'linear-gradient(to bottom, #363c72 0, #33386f 62.5%)',
  },
}));

export const StyledCode = styled(Typography, {
  shouldForwardProp: (prop: string) => !['isTabletMenu'].includes(prop),
})<{ isTabletMenu: boolean }>(({ isTabletMenu }) => ({
  fontWeight: 500,
  ...(isTabletMenu && {
    fontSize: '16px',
    textTransform: 'uppercase',
    color: '#FFFFFF !important',
  }),
}));
