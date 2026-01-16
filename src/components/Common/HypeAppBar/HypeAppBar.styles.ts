import { AppBar, AppBarProps, Box, BoxProps, styled, Toolbar, ToolbarProps } from '@mui/material';
import { HypeButtonProps } from '../HypeButton/HypeButton.styles';
import HypeButton from '../HypeButton/HypeButton';

export const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop: string) => !['isblurred', 'isLoggedIn'].includes(prop),
})<AppBarProps & { isblurred?: boolean, isLoggedIn?: boolean }>(({ isblurred, isLoggedIn = false }) => ({
  width: 'calc(100% + 256px)',
  height: '167px',
  marginLeft: '-256px',
  background: 'none',
  boxShadow: 'none',
  backdropFilter: isblurred ? 'blur(10px)' : 'none',
  transition: 'backdrop-filter .3s ease',
  '@media (width <= 1024px)': {
    width: '100%',
    height: '68px',
    marginLeft: '0',
  },

  ...(isLoggedIn && {
    '@media (width <= 1024px)': {
      backdropFilter: 'blur(10px)',
      background: '#4D54924D',
      width: '100%',
      height: '68px',
      marginLeft: '0',
    },
  }),
}));

export const StyledToolbar = styled(Toolbar)<ToolbarProps>(() => ({
  height: '100%',
  padding: '0 40px !important',
  justifyContent: 'space-between',
  '@media (width <= 1024px)': {
    padding: '0 16px !important',
  },
}));

export const StyledBoxLogo = styled(Box)<BoxProps>(() => ({
  '& img': {
    width: '68px',
    height: '68px',
  },
  '& span': {
    color: '#91FF4D',
  },
  '@media (max-width: 1024px)': {
    '& p': {
      display: 'none',
    },
    '& img': {
      width: '40px',
      height: '40px',
    },
  },
}));

export const StyledHypeButtonBackground = styled(HypeButton)<HypeButtonProps>(() => ({
  '--variant-containedBg': 'rgba(62, 68, 121, 0.3)',
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledHypeButton = styled(HypeButton)<HypeButtonProps>(() => ({
  '@media (width <= 1024px)': {
    height: '48px',
  },
}));

export const StyledHypeButtonWithPadding = styled(StyledHypeButtonBackground)<HypeButtonProps & { textmaxwidth?: string }>(
  ({ textmaxwidth = '70%' }) => ({
    padding: '0 16px',
    maxWidth: '180px',
    minWidth: '100px',
    '& p': {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: textmaxwidth,
      whiteSpace: 'nowrap',
    },
  })
);

export const StyledBoxSeparator = styled(Box)<BoxProps & { background?: string }>(
  ({ background = '#292E5B' }) => ({
    background,
  })
);

export interface HypeAppBarProps extends AppBarProps {
  handleChat?: () => void;
  handleNotification?: () => void;
};
